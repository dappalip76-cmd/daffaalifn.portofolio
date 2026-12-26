// MENAMPILKAN ISI konten.js KE HALAMAN (tidak perlu diubah)
const $ = (id) => document.getElementById(id);
const isi = (id, teks) => ($(id).textContent = teks);

document.title = JUDUL.tabBrowser;
isi("namaDepan", PEMBUKA.namaDepan);
isi("namaBelakang", PEMBUKA.namaBelakang);
isi("kalimat", PEMBUKA.kalimat);
isi("judulTentang", JUDUL.tentang);
isi("judulKarya", JUDUL.karya);
isi("judulKontak", JUDUL.kontak);
isi("cerita", TENTANG.cerita);
isi("ajakan", KONTAK.ajakan);

$("rincian").innerHTML = TENTANG.rincian
  .map(([label, teks]) => `<div><dt>${label}</dt><dd>${teks}</dd></div>`)
  .join("");

const bingkai = (nama, alt) => `
  <div class="bingkai" data-file="img/${nama}.jpg (1920×1080)">
    <img src="img/${nama}.jpg" alt="${alt}" onerror="this.remove()">
  </div>`;

const kartuBroadcast = (k) => {
  const tautan = k.link
    ? `href="${k.link}" target="_blank" rel="noopener"`
    : "";
  return `
  <article class="karya">
    <a class="layar" ${tautan}><img src="img/${k.foto}.jpg" alt="${k.judul}"></a>
    <h4>${k.judul}</h4>
    <p><strong>Sebagai:</strong> ${k.sebagai}</p>
    <p>${k.deskripsi}</p>
    ${k.link ? `<p><a ${tautan}>Tonton atau dengarkan</a></p>` : ""}
  </article>`;
};

const kartuDesain = (k) => `
  <article class="karya blok">
    <h4>${k.judul}</h4>
    <p>${k.deskripsi}</p>
    <p><strong>Sebagai:</strong> Desainer grafis</p>
    <div class="dua-kolom">
      ${Array.from({ length: k.jumlahFoto }, (_, i) => bingkai(`desain-${k.namaFoto}-${i + 1}`, k.judul)).join("")}
    </div>
  </article>`;

const kartuFoto = (k) => `
  <article class="karya">
    ${bingkai("foto-" + k.namaFoto, k.judul)}
    <h4>${k.judul}</h4>
    <p>${k.deskripsi}</p>
    <p><strong>Sebagai:</strong> Fotografer</p>
  </article>`;

$("daftar").innerHTML = `
  <h3 class="bagian">${JUDUL.broadcast}</h3>
  <div class="grid">${BROADCAST.map(kartuBroadcast).join("")}</div>
  <h3 class="bagian">${JUDUL.desain}</h3>
  ${DESAIN.map(kartuDesain).join("")}
  <h3 class="bagian">${JUDUL.foto}</h3>
  <div class="dua-kolom">${FOTO.map(kartuFoto).join("")}</div>`;

const wa = KONTAK.whatsapp.replace(/\D/g, "").replace(/^0/, "62");
$("email").href = "mailto:" + KONTAK.email;
$("whatsapp").href = "https://wa.me/" + wa;
$("instagram").href = "https://www.instagram.com/" + KONTAK.instagram;
$("info").innerHTML =
  `${KONTAK.email}<br>${KONTAK.whatsapp}<br>@${KONTAK.instagram}`;
