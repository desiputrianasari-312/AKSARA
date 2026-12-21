import { JENIS, KELAS, MAPEL } from "./config.js";
import { KELAS_ASESMEN } from "./soal.js";
import { DEMO, ambil, tambah, ubah, hapus, pantauAdmin, masuk, keluar, aman, salinBawaan } from "./store.js";
const $ = id => document.getElementById(id);
const F = $("fMedia");
[[F.jenis, JENIS], [F.kelas, KELAS], [F.mapel, MAPEL]].forEach(([el, l]) => l.forEach(v => el.add(new Option(v, v))));
const S = $("fSoal");
KELAS_ASESMEN.forEach(v => S.kelas.add(new Option("Kelas " + v, v))); MAPEL.forEach(v => S.mapel.add(new Option(v, v)));
let data = {};
const tombol = (aksi, id, label) => `<button type="button" class="tombol garis" data-aksi="${aksi}" data-id="${aman(id)}">${label}</button> `;

async function muat() {
  for (const n of ["media","soal","dokumentasi","umpanbalik"]) data[n] = await ambil(n);
  $("lMedia").innerHTML = data.media.map(m => `<div class="ulasan"><b>${aman(m.judul)}</b> · ${aman(m.jenis)} · ${m.dilihat || 0} kali dibuka<br>${tombol("edit", m.id, "Ubah")}${tombol("hapusMedia", m.id, "Hapus")}</div>`).join("");
  $("lSoal").innerHTML = data.soal.map(x => `<div class="ulasan"><b>${aman(x.materi)}</b> · Kelas ${aman(x.kelas)} · ${aman(x.mapel)} · ${x.dilihat || 0} kali dibuka<br>${tombol("editSoal", x.id, "Ubah")}${tombol("hapusSoal", x.id, "Hapus")}</div>`).join("") || "<p>Belum ada soal.</p>";
  $("salin").hidden = DEMO || data.media.length > 0;
  $("lDok").innerHTML = data.dokumentasi.map(d => `<div class="ulasan"><b>${aman(d.judul)}</b><br>${tombol("hapusDok", d.id, "Hapus")}</div>`).join("");
  $("lUmpan").innerHTML = data.umpanbalik.map(u => `<div class="ulasan"><b>${aman(u.nama)}</b> (${aman(u.peran)}, ${u.bintang}★) ${u.tampil ? "· sudah tampil" : "· menunggu"}<br>${aman(u.pesan)}
    <textarea maxlength="500" id="b-${aman(u.id)}" placeholder="Tulis balasan (boleh kosong)">${aman(u.balasan)}</textarea>
    ${tombol("terbit", u.id, "Setujui & simpan balasan")}${tombol("sembunyi", u.id, "Sembunyikan")}${tombol("hapusUmpan", u.id, "Hapus")}</div>`).join("") || "<p>Belum ada umpan balik.</p>";
}

document.addEventListener("click", async e => {
  const b = e.target.closest("[data-aksi]"); if (!b) return;
  const { aksi, id } = b.dataset;
  try {
    if (aksi === "edit") {
      const m = data.media.find(x => x.id === id);
      F.idm.value = id; ["judul","deskripsi","jenis","kelas","mapel","tautan","gambar"].forEach(k => F[k].value = m[k] || "");
      F.scrollIntoView(); return;
    }
    if (aksi === "editSoal") {
      const x = data.soal.find(v => v.id === id);
      S.ids.value = id; ["materi","kelas","mapel","tautan"].forEach(k => S[k].value = x[k] || "");
      S.scrollIntoView(); return;
    }
    if (aksi.startsWith("hapus")) {
      // klik dua kali untuk menghapus
      if (b.textContent !== "Yakin hapus?") { b.textContent = "Yakin hapus?"; return; }
      await hapus({ hapusMedia: "media", hapusSoal: "soal", hapusDok: "dokumentasi", hapusUmpan: "umpanbalik" }[aksi], id);
    }
    if (aksi === "terbit") await ubah("umpanbalik", id, { tampil: true, balasan: $("b-" + id).value.trim() });
    if (aksi === "sembunyi") await ubah("umpanbalik", id, { tampil: false });
    await muat();
  } catch (err) { console.error(err); b.textContent = "Gagal, coba lagi"; }
});

F.addEventListener("submit", async e => {
  e.preventDefault();
  const isi = Object.fromEntries(["judul","deskripsi","jenis","kelas","mapel","tautan","gambar"].map(k => [k, F[k].value.trim()]));
  if (F.idm.value) await ubah("media", F.idm.value, isi); else await tambah("media", { ...isi, dilihat: 0 });
  F.reset(); F.idm.value = ""; muat();
});
S.addEventListener("submit", async e => {
  e.preventDefault();
  const isi = Object.fromEntries(["materi","kelas","mapel","tautan"].map(k => [k, S[k].value.trim()]));
  if (S.ids.value) await ubah("soal", S.ids.value, isi); else await tambah("soal", { ...isi, dilihat: 0 });
  S.reset(); S.ids.value = ""; muat();
});
$("fDok").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target;
  await tambah("dokumentasi", { judul: f.judul.value.trim(), keterangan: f.keterangan.value.trim(), gambar: f.gambar.value.trim() });
  f.reset(); muat();
});
$("salin").onclick = async () => {
  $("salin").disabled = true; $("pesanSalin").textContent = "Menyalin…";
  try { await salinBawaan(); $("pesanSalin").textContent = "Selesai."; await muat(); }
  catch (err) { console.error(err); $("pesanSalin").textContent = "Gagal menyalin: " + (err.code || err.message); }
  $("salin").disabled = false;
};
$("masuk").onclick = () => DEMO || masuk().catch(err => $("pesanLogin").textContent = "Gagal masuk: " + err.code);
$("keluar").onclick = e => { e.preventDefault(); keluar(); };
pantauAdmin((ok, user) => {
  $("panel").hidden = !ok; $("login").hidden = ok; $("keluar").hidden = !user;
  if (ok) muat(); else if (user) $("pesanLogin").textContent = "Akun ini bukan admin.";
});
