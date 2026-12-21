// ============================================================
//  BANK SOAL LATIHAN ASESMEN LINGKUP MATERI
//  Edit berkas ini langsung di GitHub (ikon pensil), lalu "Commit changes".
// ============================================================
//
//  CARA MENAMBAH SOAL: salin satu baris { ... }, tempel di bawahnya, ubah isinya.
//
//   id      : kode unik tanpa spasi (huruf kecil, angka, tanda -). JANGAN diubah setelah
//             dipakai, karena jumlah akses menempel pada kode ini.
//   kelas   : "1" sampai "12" (tulis di dalam tanda kutip)
//   mapel   : salah satu nama di MAPEL (config.js), mis. "IPAS"
//   materi  : judul latihan yang tampil di kartu
//   tautan  : alamat soal (Google Form, Wayground, Canva, web CBT, dll).
//             Kosongkan "" kalau belum siap, kartu akan menampilkan "Segera hadir".
//
//  Soal terbaru taruh di PALING ATAS supaya tampil lebih dulu.

export const KELAS_ASESMEN = ["1","2","3","4","5","6","7","8","9","10","11","12"];

export const SOAL = [
  // ---- CONTOH: hapus atau ganti dengan soal Ibu ----
  { id:"k5-ipas-daur-air",    kelas:"5", mapel:"IPAS",                 materi:"Daur Air dan Kegiatan Manusia",             tautan:"" },
  { id:"k5-mtk-pecahan",      kelas:"5", mapel:"Matematika",           materi:"Operasi Hitung Pecahan dan Desimal",        tautan:"" },
  { id:"k5-pancasila-sila",   kelas:"5", mapel:"Pendidikan Pancasila", materi:"Makna Sila-sila Pancasila",                 tautan:"" },
  { id:"k5-bin-teks",         kelas:"5", mapel:"Bahasa Indonesia",     materi:"Jenis Teks dan Makna Denotatif",            tautan:"" },
  { id:"k3-mtk-berat",        kelas:"3", mapel:"Matematika",           materi:"Mengukur Berat dengan Satuan Baku",         tautan:"" },
  { id:"k3-ipas-siklus",      kelas:"3", mapel:"IPAS",                 materi:"Siklus Hidup Hewan dan Tumbuhan",           tautan:"" },
  { id:"k3-bin-aktif-pasif",  kelas:"3", mapel:"Bahasa Indonesia",     materi:"Kalimat Aktif dan Pasif",                   tautan:"" },
];
