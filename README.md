# ☕ grab a coffee

![status](https://img.shields.io/badge/status-completed-e08b46?style=for-the-badge)
![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white)
![typescript](https://img.shields.io/badge/typescript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![supabase](https://img.shields.io/badge/supabase-postgres-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

> bot barista discord retro pixel-art — seduh kopi virtual lewat animasi bertahap, koleksi resep kalcer, dan dapetin struk kafe + kartu barista visual otomatis.

### 📚 referensi & sumber materi
mekanik seduh, progresi alat barista (*blade grinder*, *french press*, *moka pot*, *v60*, hingga *espresso machine*), metode *japanese iced coffee*, serta detail rasio & variabel ekstraksi di bot ini merujuk pada buku panduan:

* ***the coffee survival guide: brewing café-quality coffee at home, with straight talk on freshness, gear, recipes and what really makes a great cup*** — oleh **canadian barista institute** ([canadianbaristainstitute.com](https://canadianbaristainstitute.com))
---

### ✨ fitur utama
* **meja seduh interaktif (`/racik`):** pilih menu kopi, biji kopi (*house blend, aceh gayo honey, toraja sapan, ethiopia yirgacheffe*), dan gaya seduh lewat dropdown interaktif.
* **animasi proses nyeduh:** proses ekstraksi kopi jalan bertahap lengkap sama progress bar dan animasi mesin espresso (`brewing.gif`).
* **struk & kartu barista pixel-art (`@napi-rs/canvas`):** otomatis ngerender struk pesanan dan kartu profil barista (`barista guild id`) lengkap sama bar xp, tier level, dan gear aktif.
* **traktir teman (`/traktir`):** kirim segelas kopi virtual ke teman satu server lengkap sama struk hadiah visual.
* **progres tersimpan:** semua xp, level, jumlah seduhan, dan resep yang kebuka tersimpan otomatis di **supabase**.

---

### 🕹️ daftar command

| command | fungsi |
| :--- | :--- |
| `/racik` | buka meja seduh interaktif & mulai animasi nyeduh kopi |
| `/profil` | cek kartu barista visual, level, gear aktif, dan statistik ngopi |
| `/resep` | lihat daftar resep kopi yang udah & belum kebuka |
| `/traktir @teman` | traktir kopi spesial ke teman lengkap pakai struk hadiah |

---

### 🛠️ tech stack
* **runtime & bahasa:** node.js + typescript
* **framework bot:** discord.js (slash commands, select menus, buttons, attachments)
* **engine grafis:** `@napi-rs/canvas` (custom pixel frame, progress bar, & render sprite)
* **database:** supabase (postgresql)

---

### 🚀 cara jalanin di lokal

1. **clone repo & install package**
   ```bash
   git clone [https://github.com/nymphicgamine/grab-a-coffee.git](https://github.com/nymphicgamine/grab-a-coffee.git)
   cd grab-a-coffee
   npm install
