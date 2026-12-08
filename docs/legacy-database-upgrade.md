# Upgrade database lama tanpa membuang akun

Untuk database **auth-only** yang sudah berisi akun, tetapi belum mempunyai tabel
`TaskList` dan `Task`. Database yang sudah sesuai schema sekarang tidak memerlukan
upgrade ini. Jangan mengedit migrasi yang pernah diterapkan.

## Urutan pelaksanaan

1. Hentikan API sementara dan buat backup PostgreSQL yang dapat dipulihkan.
2. Periksa status migrasi dengan `bun run db:status`. Simpan jumlah akun sebelum
   upgrade. Pastikan database yang dituju benar.
3. Jalankan SQL berikut memakai konfigurasi database proyek:

   ```bash
   bun --bun run prisma db execute --file scripts/upgrade-legacy.sql --config prisma7.config.ts
   ```

   SQL berjalan dalam satu transaksi. Kolom `user` diubah namanya ke `username`
   jika masih memakai schema awal; `password` diubah ke `passwordHash` tanpa
   menghapus nilainya. Timestamp akun lama diisi sebelum dibuat wajib.
   Tabel dan indeks tugas dibuat sesuai schema saat ini.

   SQL menolak kolom ganda, password dengan encoding tidak dikenal, atau tabel
   tugas yang sudah ada. Kegagalan membatalkan seluruh transaksi. Jangan menonaktifkan
   pemeriksaan ini: schema parsial atau password plaintext memerlukan penanganan tersendiri.

4. Pastikan jumlah akun dan ID tetap sama. Bandingkan schema:

   ```bash
   bun --bun run prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --exit-code --config prisma7.config.ts
   ```

   Lanjut hanya jika diff kosong (exit code 0). Exit code 2 berarti ada perbedaan
   yang perlu ditinjau. Error bukan bukti schema sudah cocok.

5. **Hanya setelah langkah 4 berhasil**, rekonsiliasi migrasi yang masih pending
   atau gagal. Jalankan hanya untuk migrasi yang belum tercatat berhasil:

   ```bash
   bun --bun run prisma migrate resolve --applied 20261126000252_user_to_username_user --config prisma7.config.ts
   bun --bun run prisma migrate resolve --applied 20261201065347_add_task_lists_tasks_and_update_user --config prisma7.config.ts
   bun run db:status
   ```

   `resolve` hanya mencatat riwayat, bukan mengubah schema. Jangan memakainya sebelum
   SQL dan verifikasi berhasil. Jangan replay SQL migrasi lama yang menjatuhkan kolom.

6. Jalankan kembali API. Pengujian login dengan akun lama dilakukan pemilik proyek.

Script ini tidak dijalankan otomatis oleh install, start, build, atau typecheck.
Data yang sudah terhapus sebelum upgrade hanya dapat dipulihkan dari backup.
