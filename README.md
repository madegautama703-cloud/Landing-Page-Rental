# NUSA · Sewa motor Bali

Pengunjung bisa memilih motor, membandingkan tarif harian dan mingguan, lalu mengirim rincian sewa melalui WhatsApp.

Atur armada, biaya antar, aksesori dan nomor WhatsApp di `lib/rental-data.ts`. Pastikan nomor tujuan sudah benar sebelum publikasi.

## Menjalankan aplikasi

Gunakan Node.js 24 dan npm.

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000).

## Pemeriksaan

- `npm test` menjalankan tes lokal tanpa menghubungi layanan eksternal.
- `npm run typecheck` memeriksa tipe TypeScript.
- `npm run build` membuat versi produksi untuk dijalankan dengan `npm start`.
