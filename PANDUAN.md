# Menayangkan dan mengembangkan AKSARA (gratis)

## Tahap 1. Terbitkan dengan GitHub Pages
1. Ekstrak aksara-web.zip di komputer.
2. Masuk ke github.com (akun desiputrianasari-312) > New repository > nama: aksara > Public > Create.
3. Klik "uploading an existing file" (atau Add file > Upload files). Seret SEMUA isi folder hasil ekstrak,
   termasuk folder img dan fonts, lalu Commit changes.
4. Settings > Pages > Source: "Deploy from a branch" > Branch: main, folder /(root) > Save.
5. Tunggu beberapa menit. Alamat web: https://desiputrianasari-312.github.io/aksara/

Pada tahap ini web masih "Mode contoh": umpan balik dan jumlah dibuka BELUM tersimpan.

## Tahap 2. Sambungkan Firebase (sebelum link dibagikan)
1. console.firebase.google.com > buat project baru. Tetap di paket Spark (gratis).
2. Firestore (menu Build, atau Databases & Storage) > Create database > lokasi asia-southeast2 > production mode.
3. Tab Rules: hapus isinya, tempel isi firestore.rules, ganti isi-email-admin@gmail.com dengan Gmail Ibu > Publish.
4. Authentication (menu Build, atau Security) > Get started > Sign-in method > Google > Enable > Save.
5. Authentication > Settings > Authorized domains > Add domain: desiputrianasari-312.github.io
6. Project settings > Your apps > ikon Web (</>) > daftarkan > salin apiKey, authDomain, projectId, appId.
7. Di GitHub, buka config.js > ikon pensil > tempel keempat nilai itu dan isi ADMIN_EMAIL > Commit changes.
8. Buka .../aksara/admin.html > Masuk dengan Google > klik "Salin media bawaan ke database" (cukup sekali).

## Menambah atau mengubah media (tanpa koding)
1. Gambar sampul: di GitHub buka folder img > Add file > Upload files > Commit.
   Nama file huruf kecil tanpa spasi, ukuran di bawah 300 KB, rasio 16:9.
2. Buka .../aksara/admin.html > isi form > Gambar sampul: img/namafile.jpg > Simpan media.
3. Ubah atau Hapus tersedia di daftar media. Media baru tampil paling depan.

## Membalas umpan balik
admin.html > Umpan balik > tulis balasan > "Setujui & simpan balasan".

## Mengubah tampilan atau menu
- Minta bantuan Claude. Jika membuka percakapan baru, lampirkan zip web ini.
- Saat mengunggah berkas perbaikan, JANGAN menimpa config.js yang sudah berisi data Firebase.
- Unggah hanya berkas yang berubah (Add file > Upload files), lalu muat ulang web dengan Ctrl+F5.

## Catatan
- Repository dan web bersifat publik, termasuk email admin dan apiKey Firebase. Pengamannya adalah
  firestore.rules dan login Google. Jangan pernah menaruh kata sandi di repository.
- "Kali dibuka" menghitung klik tombol Buka, bukan jumlah orang.
- Jangan unggah foto murid tanpa izin orang tua, dan jangan cantumkan nama lengkap murid.

## Mengganti judul di Beranda
Buka `config.js`, cari bagian `BERANDA`, lalu ubah `judul`, `kepanjangan`, atau warnanya.
Huruf di dalam `[ ]` diberi warna sorot. Untuk judul berupa gambar, simpan gambarnya di folder `img`
dan isi `gambarJudul`, misalnya `"img/judul.png"`.
