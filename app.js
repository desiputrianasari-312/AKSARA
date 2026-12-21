import { JENIS, KELAS, MAPEL, PERAN, BERANDA } from "./config.js";
import { DEMO, ambil, tambah, hitungBuka, aman, amanTautan } from "./store.js";
import { KELAS_ASESMEN } from "./soal.js";
const $ = id => document.getElementById(id);
const opsi = (el, list, awalan = "") => list.forEach(v => el.add(new Option(awalan && v !== "Umum" ? awalan + v : v, v)));
opsi($("fJenis"), JENIS); opsi($("fKelas"), KELAS, "Kelas "); opsi($("fMapel"), MAPEL);
opsi($("fUmpan").peran, PERAN);
$("demo").hidden = !DEMO;
let media = [];

// Judul dan kepanjangan diambil dari config.js
const h1 = document.querySelector("#beranda .judul"), sub = document.querySelector("#beranda .panjang");
if (BERANDA.gambarJudul) {
  const img = new Image(); img.src = BERANDA.gambarJudul; img.alt = BERANDA.judul + ", " + BERANDA.kepanjangan.replace(/[\[\]]/g, ""); h1.replaceChildren(img);
  sub.hidden = true;
} else h1.textContent = BERANDA.judul;
h1.style.color = BERANDA.warnaJudul; sub.style.color = BERANDA.warnaKepanjangan;
sub.replaceChildren(...BERANDA.kepanjangan.split(/\[([^\]]*)\]/).map((t, i) => {
  if (!(i % 2)) return t;
  const b = document.createElement("b"); b.textContent = t; b.style.color = BERANDA.warnaSorot; return b;
}));
document.getElementById("logo").src = BERANDA.logo;
document.getElementById("tujuan").replaceChildren(...BERANDA.tujuan.split(/\[([^\]]*)\]/).map((t, i) => {
  if (!(i % 2)) return t;
  const m = document.createElement("mark"); m.textContent = t; return m;
}));
document.querySelector(".merek").textContent = BERANDA.judul;
document.title = BERANDA.judul + " · Desi Putrianasari";

// Daftar dibagi per halaman supaya layar tidak perlu digulir
function bagi(wadah, nav, list, per, buat, kosong) {
  let hal = 0;
  const total = Math.max(1, Math.ceil(list.length / per));
  const tampil = () => {
    $(wadah).innerHTML = list.slice(hal * per, (hal + 1) * per).map(buat).join("") || kosong;
    $(nav).innerHTML = total > 1 ? `<button class="tombol garis" ${hal ? "" : "disabled"} aria-label="Sebelumnya">‹</button><span>${hal + 1} / ${total}</span><button class="tombol garis" ${hal < total - 1 ? "" : "disabled"} aria-label="Berikutnya">›</button>` : "";
    const [kiri, kanan] = $(nav).querySelectorAll("button");
    if (kiri) { kiri.onclick = () => { hal--; tampil(); }; kanan.onclick = () => { hal++; tampil(); }; }
  };
  tampil();
}
// Panggung 1280x720 (16:9) diperkecil atau diperbesar mengikuti layar
const paskan = () => $("layar").style.transform = `translate(-50%,-50%) scale(${Math.min(innerWidth / 1280, innerHeight / 720)})`;
addEventListener("resize", paskan); paskan();
function tampilView(id) {
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== id);
  document.querySelectorAll("#menu [data-v]").forEach(m => m.toggleAttribute("aria-current", m.dataset.v === id));
  $("bAsesmen").toggleAttribute("aria-current", id === "asesmen");
  tutupDrop();
}
document.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => tampilView(b.dataset.v)));

// Latihan Asesmen: menu kelas 1-12 -> halaman bank soal
function tutupDrop() { $("dropKelas").hidden = true; $("bAsesmen").setAttribute("aria-expanded", "false"); }
$("dropKelas").innerHTML = KELAS_ASESMEN.map(k => `<button type="button" role="menuitem" data-kelas="${k}">Kelas ${k}</button>`).join("");
$("bAsesmen").addEventListener("click", e => {
  e.stopPropagation();
  const buka = $("dropKelas").hidden;
  $("dropKelas").hidden = !buka; $("bAsesmen").setAttribute("aria-expanded", String(buka));
});
document.addEventListener("click", e => { if (!e.target.closest(".menu-asesmen")) tutupDrop(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") tutupDrop(); });
$("dropKelas").addEventListener("click", e => {
  const b = e.target.closest("[data-kelas]"); if (b) bukaKelas(b.dataset.kelas);
});
let kelasSoal = "1", soal = [];
opsi($("fMapelSoal"), MAPEL);
function bukaKelas(k) {
  kelasSoal = k; $("cariSoal").value = ""; $("fMapelSoal").value = "";
  $("judulAsesmen").textContent = "Bank Soal Latihan Asesmen Lingkup Materi · Kelas " + k;
  tampilView("asesmen"); gambarSoal();
}
function gambarSoal() {
  const q = $("cariSoal").value.toLowerCase();
  const hasil = soal.filter(s => s.kelas === kelasSoal &&
    (!q || s.materi.toLowerCase().includes(q)) && (!$("fMapelSoal").value || s.mapel === $("fMapelSoal").value));
  bagi("daftarSoal", "hSoal", hasil, 8, s => `<article class="kartu soal"><div class="isi"><small>${aman(s.mapel)} · Kelas ${aman(s.kelas)}</small><h3>${aman(s.materi)}</h3>
    <div class="bawah"><span>👁 ${Number(s.dilihat) || 0} kali dibuka</span>
    ${amanTautan(s.tautan) ? `<a class="tombol" data-id="${aman(s.id)}" href="${amanTautan(s.tautan)}" target="_blank" rel="noopener">Kerjakan</a>` : "<span>Segera hadir</span>"}</div></div></article>`,
    "<p>Belum ada soal untuk kelas ini. Segera hadir.</p>");
}
["cariSoal", "fMapelSoal"].forEach(i => $(i).addEventListener("input", gambarSoal));
$("daftarSoal").addEventListener("click", e => {
  const a = e.target.closest("a[data-id]"); if (!a) return;
  const s = soal.find(x => x.id === a.dataset.id);
  hitungBuka(s.id, "soal").then(() => { if (!DEMO) s.dilihat = (s.dilihat || 0) + 1; gambarSoal(); }).catch(console.error);
});

function gambar() {
  const q = $("cari").value.toLowerCase();
  const hasil = media.filter(m =>
    (!q || (m.judul + " " + m.deskripsi).toLowerCase().includes(q)) &&
    (!$("fJenis").value || m.jenis === $("fJenis").value) &&
    (!$("fKelas").value || m.kelas === $("fKelas").value) &&
    (!$("fMapel").value || m.mapel === $("fMapel").value));
  bagi("daftar", "hMedia", hasil, 4, m => `<article class="kartu">
    ${amanTautan(m.gambar) ? `<img src="${amanTautan(m.gambar)}" alt="">` : `<div class="sampul">${aman(m.jenis)}</div>`}
    <div class="isi"><small>${aman(m.mapel)} · Kelas ${aman(m.kelas)}</small><h3>${aman(m.judul)}</h3><p>${aman(m.deskripsi)}</p>
    <div class="bawah"><span>👁 ${Number(m.dilihat) || 0} kali dibuka</span>
    ${amanTautan(m.tautan) ? `<a class="tombol" data-id="${aman(m.id)}" href="${amanTautan(m.tautan)}" target="_blank" rel="noopener">Buka</a>` : "<span>Segera hadir</span>"}</div></div></article>`, "<p>Belum ada media yang cocok.</p>");
}
["cari","fJenis","fKelas","fMapel"].forEach(i => $(i).addEventListener("input", gambar));

$("daftar").addEventListener("click", e => {
  const a = e.target.closest("a[data-id]"); if (!a) return;
  const m = media.find(x => x.id === a.dataset.id);
  hitungBuka(m.id).then(() => { if (!DEMO) m.dilihat = (m.dilihat || 0) + 1; gambar(); }).catch(console.error);
});

$("fUmpan").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, tombol = f.querySelector("button");
  tombol.disabled = true;
  try {
    await tambah("umpanbalik", { nama: f.nama.value.trim(), peran: f.peran.value, bintang: Number(f.bintang.value), pesan: f.pesan.value.trim(), tampil: false, balasan: "" });
    f.reset(); $("status").textContent = "Terima kasih. Pesan Anda menunggu persetujuan admin.";
  } catch (err) { console.error(err); $("status").textContent = "Pesan belum terkirim. Coba lagi."; }
  tombol.disabled = false;
});

async function mulai() {
  try {
    media = await ambil("media"); gambar();
    try { soal = await ambil("soal"); gambarSoal(); } catch (err) { console.error(err); }
    const u = await ambil("umpanbalik", true);
    bagi("ulasan", "hUlasan", u, 3, x => `<div class="ulasan"><div class="kepala"><b>${aman(x.nama)}</b> · ${aman(x.peran)} · ${"★".repeat(Math.min(5, Math.max(0, x.bintang | 0)))}</div><span class="pesan">${aman(x.pesan)}</span>${x.balasan ? `<span class="balasan"><b>Balasan admin:</b> ${aman(x.balasan)}</span>` : ""}</div>`, "<p>Belum ada umpan balik yang ditampilkan.</p>");
  } catch (err) { console.error(err); $("daftar").textContent = "Data gagal dimuat. Muat ulang halaman."; }
}
mulai();

// Musik latar: dicoba langsung menyala saat web dibuka. Kalau browser menahannya
// (aturan autoplay), musik menyala pada sentuhan, klik, atau tombol keyboard pertama.
const lagu = new Audio("musik.mp3");
lagu.loop = true; lagu.volume = 0.5;
let mauMusik = true, lanjutkan = false;
try { mauMusik = localStorage.getItem("musik") !== "mati"; } catch {}
const tombolMusik = document.createElement("button");
tombolMusik.type = "button"; tombolMusik.className = "musik";
$("layar").append(tombolMusik);   // pojok kiri bawah
const labelMusik = () => {
  tombolMusik.textContent = mauMusik ? "♪ Musik: nyala" : "♪ Musik: mati";
  tombolMusik.setAttribute("aria-pressed", String(mauMusik));
};
const putar = () => lagu.play().catch(() => {});
labelMusik();
if (mauMusik) putar();
const pemicu = ["pointerdown", "keydown", "touchstart"];
const mulaiPertama = e => { if (mauMusik && lagu.paused && !tombolMusik.contains(e.target)) putar(); };
pemicu.forEach(t => addEventListener(t, mulaiPertama, true));
lagu.addEventListener("playing", () => pemicu.forEach(t => removeEventListener(t, mulaiPertama, true)));
tombolMusik.addEventListener("click", () => {
  if (lagu.paused) { mauMusik = true; putar(); } else { mauMusik = false; lagu.pause(); }
  try { localStorage.setItem("musik", mauMusik ? "nyala" : "mati"); } catch {}
  labelMusik();
});
// berhenti saat membuka media di tab lain, supaya tidak bertabrakan dengan suara gim
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { lanjutkan = !lagu.paused; lagu.pause(); }
  else if (lanjutkan && mauMusik) putar();
});
