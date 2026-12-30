# Worlds-Talents — World of Talent

## Struktur

- `index.html` — halaman utama
- `style.css` — desain
- `app.js` — interaksi aplikasi dan alur login/profil
- `firebase.js` — konfigurasi Firebase Web SDK
- `firestore.rules` — aturan keamanan Firestore

Semua file frontend berada di root repository. Path di `index.html` sudah disesuaikan untuk struktur ini.

## Konfigurasi Firebase

1. Buka `firebase.js`.
2. Ganti nilai `ISI_API_KEY`, `ISI_PROJECT_ID`, `ISI_MESSAGING_SENDER_ID`, dan `ISI_APP_ID` dengan nilai dari Firebase Console > Project settings > Your apps > Web app > Config.
3. Simpan dan commit perubahan.
4. Di Firebase Authentication, aktifkan Google dan Anonymous.
5. Di Authentication > Settings > Authorized domains, tambahkan `devismiccel-create.github.io`.
6. Publish isi `firestore.rules` di Firestore Database > Rules.

> Firebase Web config memang digunakan di browser. Jangan pernah memasukkan service-account private key ke file frontend atau GitHub.

## Jalankan lokal

Karena memakai JavaScript ES Modules, jalankan melalui server lokal (contoh Acode Preview/Live Server), bukan membuka file HTML sebagai `file://`.

## Deploy GitHub Pages

Repository Settings > Pages > Deploy from a branch > `main` > `/(root)`.

## Catatan

Versi ini mengaktifkan login Google/Guest dan pembuatan profil pemain. Mode Family 100, Ranked, Party, dan Practice pada desain awal masih berupa placeholder/notifikasi, belum menjadi gameplay.
