# Next.js + Sanity Blog Starter

README ini berisi langkah-langkah praktis untuk membangun **blog site** menggunakan **Next.js** sebagai frontend dan **Sanity** sebagai headless CMS.

---

## Tech Stack
- Next.js (App Router)
- Sanity CMS
- Tailwind CSS
- Vercel (deployment)

---

## Actionable Steps

### 1. Install Next.js
Buat project Next.js terlebih dahulu:
```bash
npx create-next-app@latest nama-project
```

Masuk ke folder project:
```bash
cd nama-project
```

---

### 2. Install Sanity di dalam project Next.js
Jalankan:
```bash
npm create sanity@latest -- --template clean --create-project "namaProjectDisini" --dataset production
```

Catatan penting:
- Saat ditanya apakah Sanity mau dikonfigurasi otomatis, **disarankan pilih `No`** kalau tujuan belajar.
- Setelah install, akan ada folder `sanity/`.
- Di dalamnya terdapat `schemaTypes/` → tempat mendefinisikan model (Post, Author, Category, dll).

Untuk bikin schema:
- Baca dokumentasi Sanity (keyword: **Schema Cheat Sheet**).
- Setelah schema dibuat, **WAJIB** di-export ke:
```ts
// sanity/schemaTypes/index.ts
```

---

### 3. Integrasi Sanity ke Frontend (Next.js)
Install Sanity client:
```bash
npm i next-sanity
```

Buat file helper, misalnya `sanity.ts`:
```ts
import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "YOUR-PROJECT-ID",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});
```

---

### 4. Fetch Data dari Sanity
Di halaman mana pun (server component recommended), buat function async:
```ts
async function getData() {
  const query = `/* GROQ query di sini */`;
  const data = await client.fetch(query);
  return data;
}
```

Gunakan hasilnya langsung di component.

---

### 5. Menampilkan Konten Artikel (Rich Content)
Install dependency berikut:
```bash
npm install @sanity/image-url
npm install @portabletext/react
npm install -D @tailwindcss/typography
```

Fungsi masing-masing:
- `@sanity/image-url` → generate URL image dari Sanity
- `@portabletext/react` → render rich text Sanity
- `@tailwindcss/typography` → styling konten artikel

Update `globals.css` dan **pastikan**:
- Tailwind Typography aktif
- Gunakan `dark:prose-invert` untuk dark mode

Biasanya butuh file:
```ts
tailwind.config.ts
```

---

### 6. Deploy Next.js ke Vercel
Folder `sanity/` **tidak boleh ikut ter-deploy** ke Vercel.

Buat file:
```txt
.vercelignore
```

Isi:
```txt
sanity
```

---

### 7. Deploy Sanity Studio
Masuk ke folder sanity:
```bash
cd sanity
npm run deploy
```

- Tentukan hostname (bebas, tapi unik)
- Sanity Studio akan online

---

### 8. ISR / Revalidation
Jangan lupa set revalidation di page:
```ts
export const revalidate = 30;
```

Artinya:
- Data akan di-refresh tiap 30 detik (Incremental Static Regeneration)

---

## Notes
- Gunakan **Server Components** untuk fetch data (lebih clean & cepat).
- GROQ adalah kunci utama → biasakan nulis query rapi.
- Pisahkan logic fetch & UI.

---

Gas build. Jangan overthinking. 🚀
