import { JENIS, KELAS, MAPEL, PERAN, BERANDA } from "./config.js";
import { DEMO, ambil, tambah, hitungBuka, aman, amanTautan } from "./store.js";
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
document.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== b.dataset.v);
  document.querySelectorAll("#menu [data-v]").forEach(m => m.toggleAttribute("aria-current", m.dataset.v === b.dataset.v));
}));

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
    const u = await ambil("umpanbalik", true);
    bagi("ulasan", "hUlasan", u, 1, x => `<div class="ulasan"><b>${aman(x.nama)}</b> · ${aman(x.peran)} · ${"★".repeat(Math.min(5, Math.max(0, x.bintang | 0)))}<br>${aman(x.pesan)}${x.balasan ? `<div class="balasan"><b>Balasan admin</b><br>${aman(x.balasan)}</div>` : ""}</div>`, "<p>Belum ada umpan balik yang ditampilkan.</p>");
  } catch (err) { console.error(err); $("daftar").textContent = "Data gagal dimuat. Muat ulang halaman."; }
}
mulai();

// Musik latar: mulai setelah klik pertama (aturan browser), bisa dimatikan lewat tombol di menu
const lagu = new Audio("musik.mp3");
lagu.loop = true; lagu.volume = 0.5;
let mauMusik = true, lanjutkan = false;
try { mauMusik = localStorage.getItem("musik") !== "mati"; } catch {}
const tombolMusik = document.createElement("button");
tombolMusik.type = "button"; tombolMusik.className = "musik";
document.getElementById("menu").append(tombolMusik);
const labelMusik = () => {
  tombolMusik.textContent = lagu.paused ? "♪ Musik: mati" : "♪ Musik: nyala";
  tombolMusik.setAttribute("aria-pressed", String(!lagu.paused));
};
const putar = () => lagu.play().catch(() => {});
lagu.addEventListener("play", labelMusik); lagu.addEventListener("pause", labelMusik); labelMusik();
const klikPertama = e => {
  document.removeEventListener("click", klikPertama, true);
  if (mauMusik && !tombolMusik.contains(e.target)) putar();
};
document.addEventListener("click", klikPertama, true);
tombolMusik.addEventListener("click", () => {
  mauMusik = lagu.paused;
  if (mauMusik) putar(); else lagu.pause();
  try { localStorage.setItem("musik", mauMusik ? "nyala" : "mati"); } catch {}
});
// berhenti saat membuka media di tab lain, supaya tidak bertabrakan dengan suara gim
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { lanjutkan = !lagu.paused; lagu.pause(); }
  else if (lanjutkan && mauMusik) putar();
});
