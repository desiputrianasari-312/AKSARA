// Isi dengan data dari Firebase Console > Project settings > Your apps > Web app
export const firebaseConfig = {
  apiKey: "AIzaSyDjE_1XSUu9iKlilnnrhl5XTEAxeaUP1Sk",
  authDomain: "aksara-536b3.firebaseapp.com",
  projectId: "aksara-536b3",
  appId: "1:942779144275:web:3391f4e6904b8f07c40ea6"
};
// Email Google yang menjadi admin. Harus sama dengan yang ada di firestore.rules
export const ADMIN_EMAIL = "desiputrianasari@gmail.com";

export const JENIS = ["Gim Edukasi", "Lab Maya", "Video", "MPI", "Poster/Gambar"];
export const KELAS = ["1","2","3","4","5","6","7","8","9","10","11","12","Umum"];
export const MAPEL = ["Matematika","IPAS","Pendidikan Pancasila","Bahasa Indonesia","Bahasa Jawa","Seni Rupa","Koding dan KA","Dawet Ayu Banjarnegara","Lainnya"];
export const PERAN = ["Murid","Orang Tua","Guru","Umum"];

// JUDUL DI BERANDA: ubah tulisan di antara tanda kutip, lalu simpan.
export const BERANDA = {
  judul: "AKSARA",
  // Kalimat tujuan web di bawah judul. Bagian di dalam [ ] diberi stabilo kuning
  tujuan: "AKSARA dibuat sebagai ruang berbagi [media pembelajaran interaktif], agar guru, murid, dan orang tua mudah menemukan serta memanfaatkannya untuk belajar yang [seru dan bermakna].",
  // Logo di kiri atas. Ganti dengan gambar sendiri, misalnya "img/logo.png"
  logo: "img/logo.svg",
  // Huruf di dalam [ ] diberi warna sorot
  kepanjangan: "[A]rena [K]reasi dan [S]umber [A]jar inte[RA]ktif",
  warnaJudul: "#14523f",
  warnaKepanjangan: "#20302a",
  warnaSorot: "#8a4a22",
  // Judul berupa gambar (sudah memuat kepanjangan). Kosongkan "" untuk memakai tulisan biasa
  gambarJudul: "img/judul.png"
};
