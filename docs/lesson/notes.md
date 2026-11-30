# Notes: Target Pencarian Langkah Kosakata pada Halaman Pelajaran (`/materi`)

Tanggal: 2026-11-30

## 1. Hasil `grep` (`git grep -n`)

Perintah yang dijalankan pada `resources/views`, `public/js`, `js`, `app`, `database`:

```
git grep -n -E "Latihan Interaktif Kosakata Modul Ini|LATIHAN KOSAKATA|Daftar Modul|\(Kosakata\)" -- resources/views public/js js app database
git grep -ni "LATIHAN KOSAKATA" -- resources/views public/js js app database
```

### Temuan Persis:

1. **"Latihan Interaktif Kosakata Modul Ini"**
   - `public/js/materi.js:5575`: `<h2 class="step-main-title">Latihan Interaktif Kosakata Modul Ini</h2>` (di dalam fungsi `renderStepLatihan(lesson)`)
   - `js/materi.js:5575`: `<h2 class="step-main-title">Latihan Interaktif Kosakata Modul Ini</h2>`

2. **"LANGKAH • LATIHAN KOSAKATA"** (di-render uppercase oleh CSS dari teks `Langkah • Latihan Kosakata`)
   - `public/js/materi.js:5574`: `<span class="step-label-pill">Langkah • Latihan Kosakata</span>`
   - `public/js/materi.js:3836`: `steps.push({ id: 'latihan', name: 'Kosakata', label: \`Langkah ${nextStepNum1} • Latihan Kosakata\` });`
   - `js/materi.js:5574`: `<span class="step-label-pill">Langkah • Latihan Kosakata</span>`
   - `js/materi.js:3836`: `steps.push({ id: 'latihan', name: 'Kosakata', label: \`Langkah ${nextStepNum1} • Latihan Kosakata\` });`

3. **"Daftar Modul"**
   - `resources/views/pages/materi.blade.php:159-161`: `<button type="button" class="btn-back-catalog" onclick="closeLessonToCatalog()" ...><span>Daftar Modul</span></button>`
   - `resources/views/pages/materi.blade.php:1316`: `<span>Daftar Modul Kurikulum</span>`
   - `resources/views/app.blade.php:1312-1314`: `<span>Daftar Modul</span>`
   - `resources/views/app.blade.php:2469`: `<span>Daftar Modul Kurikulum</span>`
   - `resources/views/legacy/app.blade.php:1312-1314`: `<span>Daftar Modul</span>`
   - `resources/views/legacy/app.blade.php:2469`: `<span>Daftar Modul Kurikulum</span>`

4. **"Langkah" + "dari" + "(Kosakata)"**
   - `public/js/materi.js:4068`: `<span>Langkah ${currentLessonStepIndex + 1} dari ${steps.length} (${escapeHtml(stepDef.name)})</span>` (dengan `stepDef.name === 'Kosakata'`)
   - `js/materi.js:4068`: `<span>Langkah ${currentLessonStepIndex + 1} dari ${steps.length} (${escapeHtml(stepDef.name)})</span>`

## 2. Berkas Bersama dengan `/kosakata`

Halaman `/kosakata` (`resources/views/pages/vocabulary.blade.php`, route `vocabulary` di `routes/web.php`) sama-sama menggunakan layout `resources/views/layouts/app.blade.php` dan `resources/views/partials/head.blade.php`, sehingga berkas berikut **dipakai bersama** antara `/materi` dan `/kosakata`:

- `resources/views/layouts/app.blade.php`
- `resources/views/partials/head.blade.php`
- `public/css/bundle.min.css`
- `public/css/auth.css`
- `public/css/materi.css`
- `public/js/data.js`
- `public/js/app.js`
- `public/js/materi.js`
- `public/js/auth.js`

Karena semua berkas di atas dipakai bersama dengan `/kosakata`, **tidak ada satu pun berkas bersama tersebut yang akan diedit**. Gaya dan skrip khusus langkah Kosakata pelajaran akan dibuat di berkas terpisah (`public/css/lesson-vocab.css` dan `public/js/lesson-vocab.js`) dengan class berawalan `lesson-`, dan hanya dimuat di `resources/views/pages/materi.blade.php` melalui `@push('head')` dan `@push('scripts')`.
