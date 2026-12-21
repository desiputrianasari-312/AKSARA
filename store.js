// Lapisan data. Tanpa konfigurasi Firebase, web berjalan dalam "mode contoh" (data tidak tersimpan).
import { firebaseConfig, ADMIN_EMAIL } from "./config.js";
export const DEMO = firebaseConfig.apiKey.startsWith("ISI");

const contoh = {
  media: [
    { id:"a", judul:"DAWET AYU", jenis:"MPI", kelas:"3", mapel:"Matematika", deskripsi:"Mengukur berat dengan satuan baku bersama Semar dan Gareng.", tautan:"https://desiputrianasari-312.github.io/dawet-ayu-satuan-berat/", gambar:"img/dawet-ayu.jpg", dilihat:0 },
    { id:"c", judul:"Jelajah RUKUN", jenis:"Gim Edukasi", kelas:"3", mapel:"Pendidikan Pancasila", deskripsi:"Mengenal dan menghargai perbedaan bahasa, agama, dan kepercayaan.", tautan:"https://jelajah-rukun.netlify.app", gambar:"img/jelajah-rukun.jpg", dilihat:0 },
    { id:"d", judul:"Jelajah AKSI", jenis:"Gim Edukasi", kelas:"3", mapel:"Bahasa Indonesia", deskripsi:"Petualangan bertahap untuk mengenali dan membedakan kalimat aktif dan pasif.", tautan:"https://jelajah-aksi.netlify.app/", gambar:"img/jelajah-aksi.jpg", dilihat:0 },
    { id:"e", judul:"Ekspedisi Kebun Ajaib", jenis:"Gim Edukasi", kelas:"3", mapel:"IPAS", deskripsi:"Menjelajah kebun untuk mengenal siklus hidup tumbuhan dari biji.", tautan:"https://ekspedisi-kebun-ajaib.netlify.app/", gambar:"img/kebun-ajaib.jpg", dilihat:0 },
    { id:"f", judul:"Math Birds Pecahan", jenis:"Gim Edukasi", kelas:"5", mapel:"Matematika", deskripsi:"Berlatih operasi hitung pecahan dan desimal lewat gim yang seru.", tautan:"https://script.google.com/macros/s/AKfycbwOZUd-EpnNmpKDspNmE4mUzKR2gYdZTYdYf_q9wOu8hqtAVnF8bu1siy9gIPSDNVL_/exec", gambar:"img/math-birds.jpg", dilihat:0 },
    { id:"g", judul:"Math Birds Bilangan Bulat", jenis:"Gim Edukasi", kelas:"5", mapel:"Matematika", deskripsi:"Berlatih tambah, kurang, kali, dan bagi bilangan bulat lewat gim.", tautan:"https://script.google.com/macros/s/AKfycbwRpOSIwdXeyc9rBDq4H5k2eQ3SYDtyiPxIn2MDMNUjG40KVY6ALhNY4IMcfJUOc6ojLg/exec", gambar:"img/math-birds-bulat.jpg", dilihat:0 },
    { id:"h", judul:"Petualangan Siklus Hidup Hewan & Tumbuhan", jenis:"MPI", kelas:"3", mapel:"IPAS", deskripsi:"Menelusuri siklus hidup kupu-kupu, katak, belalang, dan tumbuhan.", tautan:"https://desiputrianasari-312.github.io/siklus-hewan-kls3/", gambar:"img/siklus-hidup.jpg", dilihat:0 },
    { id:"i", judul:"Kalkulator Matematika (Simulasi Penggunaan Uang)", jenis:"MPI", kelas:"5", mapel:"Matematika", deskripsi:"Berlatih menghitung uang lewat simulasi belanja yang interaktif.", tautan:"https://desiputrianasari.my.canva.site/kalkulator-matematika-uang", gambar:"img/kalkulator-uang.jpg", dilihat:0 },
    { id:"j", judul:"Sejarah Kelahiran Pancasila", jenis:"MPI", kelas:"5", mapel:"Pendidikan Pancasila", deskripsi:"Menelusuri perjalanan lahirnya Pancasila sebagai dasar negara.", tautan:"https://desiputrianasari.my.canva.site/sejarah-kelahiran-pancasila", gambar:"img/sejarah-pancasila.jpg", dilihat:0 },
    { id:"k", judul:"Mengurutkan Planet", jenis:"Gim Edukasi", kelas:"6", mapel:"IPAS", deskripsi:"Menyusun planet di tata surya sesuai urutannya dari Matahari.", tautan:"https://desiputrianasari.my.canva.site/urutan-planet", gambar:"img/urutan-planet.jpg", dilihat:0 },
    { id:"l", judul:"Ekspedisi Bahasa", jenis:"MPI", kelas:"3", mapel:"Bahasa Indonesia", deskripsi:"Menjelajahi beragam jenis teks, makna denotatif, dan pola kalimat SPOK.", tautan:"https://desiputrianasari-312.github.io/ekspedisi-bahasa-kls3/", gambar:"img/ekspedisi-bahasa.jpg", dilihat:0 }
  ],
  dokumentasi: [], umpanbalik: []
};

let fs, db, auth, A;
if (!DEMO) {
  const v = "https://www.gstatic.com/firebasejs/10.12.2/";
  const { initializeApp } = await import(v + "firebase-app.js");
  fs = await import(v + "firebase-firestore.js");
  A = await import(v + "firebase-auth.js");
  const app = initializeApp(firebaseConfig);
  db = fs.getFirestore(app); auth = A.getAuth(app);
}

const waktuMs = x => x.waktu?.toMillis ? x.waktu.toMillis() : (x.waktu || 0);

export async function ambil(nama, hanyaTampil = false) {
  let data;
  if (DEMO) data = contoh[nama].filter(x => !hanyaTampil || x.tampil);
  else {
    let q = fs.collection(db, nama);
    if (hanyaTampil) q = fs.query(q, fs.where("tampil", "==", true));
    data = (await fs.getDocs(q)).docs.map(d => ({ id: d.id, ...d.data() }));
  }
  return [...data].sort((a, b) => waktuMs(b) - waktuMs(a));
}

export async function tambah(nama, isi) {
  if (DEMO) { contoh[nama].push({ id: String(Date.now()), ...isi, waktu: Date.now() }); return; }
  await fs.addDoc(fs.collection(db, nama), { ...isi, waktu: fs.serverTimestamp() });
}
export async function ubah(nama, id, isi) {
  if (DEMO) { Object.assign(contoh[nama].find(x => x.id === id), isi); return; }
  await fs.updateDoc(fs.doc(db, nama, id), isi);
}
export async function hapus(nama, id) {
  if (DEMO) { contoh[nama] = contoh[nama].filter(x => x.id !== id); return; }
  await fs.deleteDoc(fs.doc(db, nama, id));
}
export async function hitungBuka(id) {
  if (DEMO) { contoh.media.find(x => x.id === id).dilihat++; return; }
  await fs.updateDoc(fs.doc(db, "media", id), { dilihat: fs.increment(1) });
}

// Jumlah akses bank soal latihan asesmen (koleksi "akses", satu dokumen per id soal)
const aksesContoh = {};
export async function ambilAkses() {
  if (DEMO) return { ...aksesContoh };
  const s = await fs.getDocs(fs.collection(db, "akses"));
  return Object.fromEntries(s.docs.map(d => [d.id, Number(d.data().dilihat) || 0]));
}
export async function hitungAkses(id) {
  if (DEMO) { aksesContoh[id] = (aksesContoh[id] || 0) + 1; return; }
  try { await fs.updateDoc(fs.doc(db, "akses", id), { dilihat: fs.increment(1) }); }
  catch { await fs.setDoc(fs.doc(db, "akses", id), { dilihat: 1 }); }   // soal baru dibuka pertama kali
}

// Sekali saja: menyalin media yang sudah disusun di atas ke database Firebase
export async function salinBawaan() {
  if (DEMO) return;
  const awal = Date.now();
  await Promise.all(contoh.media.map(({ id, ...isi }, i) =>
    fs.setDoc(fs.doc(db, "media", id), { ...isi, waktu: fs.Timestamp.fromMillis(awal - i * 1000) })));
}

export function pantauAdmin(cb) {
  if (DEMO) return cb(true);
  A.onAuthStateChanged(auth, u => cb(!!u && u.email === ADMIN_EMAIL, u));
}
export const masuk = () => A.signInWithPopup(auth, new A.GoogleAuthProvider());
export const keluar = () => A.signOut(auth);

// Pengaman: semua teks dari database dibersihkan sebelum ditampilkan
export const aman = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
export const amanTautan = u => /^(https?:\/\/|img\/)/i.test(u || "") ? aman(u) : "";
