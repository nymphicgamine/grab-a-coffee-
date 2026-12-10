import { createClient } from '@supabase/supabase-js';
import { getLevelTier } from '../data/menu';

const supabaseUrl = (process.env.SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();

if (!supabaseUrl || !supabaseKey) {
  throw new Error('supabase_url atau supabase_service_role_key belum diisi di .env');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface BaristaProfile {
  user_id: string;
  username: string;
  xp: number;
  level: number;
  brews_count: number;
  treats_given: number;
  treats_received: number;
  unlocked_recipes: string[];
  updated_at: string;
}

export async function getOrCreateProfile(userId: string, username: string): Promise<BaristaProfile> {
  const { data, error } = await supabase
    .from('barista_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  if (data) return data as BaristaProfile;

  const fresh: BaristaProfile = {
    user_id: userId,
    username,
    xp: 0,
    level: 1,
    brews_count: 0,
    treats_given: 0,
    treats_received: 0,
    unlocked_recipes: [],
    updated_at: new Date().toISOString(),
  };

  const { data: inserted, error: insertError } = await supabase
    .from('barista_profiles')
    .insert(fresh)
    .select()
    .single();

  if (insertError) throw insertError;
  return inserted as BaristaProfile;
}

export async function recordBrew(
  userId: string,
  username: string,
  recipeId: string,
  xpGain: number
): Promise<{ profile: BaristaProfile; leveledUp: boolean }> {
  const current = await getOrCreateProfile(userId, username);
  const newXp = current.xp + xpGain;
  const newTier = getLevelTier(newXp);
  const leveledUp = newTier.level > current.level;

  const unlockedSet = new Set(current.unlocked_recipes ?? []);
  unlockedSet.add(recipeId);

  const { data, error } = await supabase
    .from('barista_profiles')
    .update({
      username,
      xp: newXp,
      level: newTier.level,
      brews_count: current.brews_count + 1,
      unlocked_recipes: Array.from(unlockedSet),
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return { profile: data as BaristaProfile, leveledUp };
}

export async function recordTreat(
  giverId: string,
  giverName: string,
  receiverId: string,
  receiverName: string,
  xpGain: number
): Promise<{ giver: BaristaProfile; receiver: BaristaProfile }> {
  const giverCur = await getOrCreateProfile(giverId, giverName);
  const receiverCur = await getOrCreateProfile(receiverId, receiverName);

  const giverXp = giverCur.xp + xpGain;
  const giverTier = getLevelTier(giverXp);

  const { data: giverData, error: giverErr } = await supabase
    .from('barista_profiles')
    .update({
      username: giverName,
      xp: giverXp,
      level: giverTier.level,
      treats_given: giverCur.treats_given + 1,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', giverId)
    .select()
    .single();

  if (giverErr) throw giverErr;

  const { data: receiverData, error: recErr } = await supabase
    .from('barista_profiles')
    .update({
      username: receiverName,
      treats_received: receiverCur.treats_received + 1,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', receiverId)
    .select()
    .single();

  if (recErr) throw recErr;

  return {
    giver: giverData as BaristaProfile,
    receiver: receiverData as BaristaProfile,
  };
}
