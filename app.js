const MENU = [
  {
    id: 1,
    n: "Kopi Susu Gula Aren",
    c: "Kopi",
    p: 22000,
    i: "image/kopisusu.jpeg",
    d: "Espresso, susu segar, gula aren asli.",
    t: "Terlaris",
  },
  {
    id: 2,
    n: "Kopi Tubruk",
    c: "Kopi",
    p: 12000,
    i: "image/kopitubruk.jpeg",
    d: "Kopi robusta tubruk, disajikan panas.",
  },
  {
    id: 3,
    n: "Es Kopi Susu",
    c: "Kopi",
    p: 20000,
    i: "image/es_kopi_susu.jpeg",
    d: "Kopi arabika, susu, es batu.",
  },
  {
    id: 4,
    n: "Kopi Pandan",
    c: "Kopi",
    p: 24000,
    i: "image/kopi_pandan.jpeg",
    d: "Espresso, susu, sirup pandan wangi.",
    t: "Favorit",
  },
  {
    id: 5,
    n: "Vietnam Drip",
    c: "Kopi",
    p: 23000,
    i: "image/Kopitiam-Vietnam-Drip.jpg",
    d: "Kopi diseduh tetes dengan susu kental manis.",
  },
  {
    id: 6,
    n: "Mie Goreng Spesial",
    c: "Mie",
    p: 27000,
    i: "🍝",
    d: "Mie goreng, telur, sayur, ayam suwir.",
    t: "Terlaris",
  },
  {
    id: 7,
    n: "Mie Ayam Bakso",
    c: "Mie",
    p: 26000,
    i: "🍜",
    d: "Mie kenyal, ayam kecap, bakso sapi.",
  },
  {
    id: 8,
    n: "Mie Kuah Pedas",
    c: "Mie",
    p: 25000,
    i: "🌶️",
    d: "Kuah kaldu pedas, telur, sawi, cabai rawit.",
  },
  {
    id: 9,
    n: "Mie Aceh",
    c: "Mie",
    p: 34000,
    i: "🍛",
    d: "Mie tebal, bumbu kari Aceh, daging sapi.",
  },
  {
    id: 10,
    n: "Nasi Goreng Kampung",
    c: "Nasi Goreng",
    p: 28000,
    i: "🍳",
    d: "Nasi goreng, telur mata sapi, acar, kerupuk.",
  },
  {
    id: 11,
    n: "Nasi Goreng Seafood",
    c: "Nasi Goreng",
    p: 36000,
    i: "🦐",
    d: "Udang, cumi, telur, sayur.",
  },
  {
    id: 12,
    n: "Nasi Goreng Gila",
    c: "Nasi Goreng",
    p: 30000,
    i: "🔥",
    d: "Sosis, bakso, ayam, telur, bumbu pedas.",
    t: "Favorit",
  },
];
const ONGKIR = 10000,
  GRATIS = 100000;
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const $ = (id) => document.getElementById(id);
const isImg = (v) => /\.(jpe?g|png|webp|svg)$/i.test(v);
let cart = {},
  cat = "Semua",
  query = "";
try {
  cart = JSON.parse(localStorage.getItem("ck-cart") || "{}") || {};
} catch (e) {
  cart = {};
}
const save = () => {
  try {
    localStorage.setItem("ck-cart", JSON.stringify(cart));
  } catch (e) {}
};
function toast(m) {
  const t = $("toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 1600);
}

function renderTabs() {
  const cats = ["Semua", ...new Set(MENU.map((m) => m.c))];
  $("tabs").innerHTML = cats
    .map(
      (c) =>
        `<button class="tab" aria-pressed="${c === cat}" data-c="${c}">${c}</button>`,
    )
    .join("");
}
function renderMenu() {
  const list = MENU.filter(
    (m) =>
      (cat === "Semua" || m.c === cat) && m.n.toLowerCase().includes(query),
  );
  $("menu").innerHTML = list.length
    ? list
        .map(
          (
            m,
          ) => `<article class="item"><div class="ico">${isImg(m.i) ? `<img src="${m.i}" alt="${m.n}">` : m.i}</div>
 ${m.t ? `<span class="tag">${m.t}</span>` : ""}<h3>${m.n}</h3><p>${m.d}</p>
 <div class="row"><span class="price">${rp(m.p)}</span><button class="add" data-a="${m.id}">Tambah</button></div></article>`,
        )
        .join("")
    : `<p class="empty">Menu “${query}” tidak ditemukan. Coba kata kunci lain.</p>`;
}
const items = () =>
  Object.entries(cart)
    .map(([id, q]) => ({ ...MENU.find((m) => m.id == id), q }))
    .filter((x) => x.n);
const sub = () => items().reduce((s, x) => s + x.p * x.q, 0);
const ongkir = () => (sub() === 0 || sub() >= GRATIS ? 0 : ONGKIR);
function renderCart() {
  const it = items(),
    s = sub(),
    o = ongkir(),
    n = it.reduce((a, x) => a + x.q, 0);
  $("lines").innerHTML = it.length
    ? it
        .map(
          (
            x,
          ) => `<div class="line"><b>${isImg(x.i) ? `<img class="thumb" src="${x.i}" alt="">` : x.i + " "}${x.n}</b><span>${rp(x.p * x.q)}</span>
 <div class="qty"><button data-m="${x.id}" aria-label="Kurangi ${x.n}">−</button><span>${x.q}</span><button data-p="${x.id}" aria-label="Tambah ${x.n}">+</button><button class="rm" data-r="${x.id}">Hapus</button></div></div>`,
        )
        .join("")
    : `<p class="empty">Keranjang masih kosong. Pilih menu untuk mulai memesan.</p>`;
  $("sum").innerHTML = it.length
    ? `<div><span>Subtotal</span><span>${rp(s)}</span></div><div><span>Ongkir</span><span>${o ? rp(o) : "Gratis"}</span></div><div class="total"><span>Total</span><span>${rp(s + o)}</span></div>`
    : "";
  $("checkout").disabled = !it.length;
  $("fab").hidden = !n;
  $("fabN").textContent = n + " item";
  $("fabT").textContent = "Lihat keranjang · " + rp(s + o);
  if (!n) $("cart").classList.remove("open");
}
function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  save();
  renderCart();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.c) {
    cat = d.c;
    renderTabs();
    renderMenu();
  } else if (d.a) {
    change(d.a, 1);
    toast("Ditambahkan ke keranjang");
  } else if (d.p) change(d.p, 1);
  else if (d.m) change(d.m, -1);
  else if (d.r) {
    delete cart[d.r];
    save();
    renderCart();
  } else if (b.id === "fab") $("cart").classList.toggle("open");
  else if (b.id === "checkout") openForm();
  else if (b.id === "close") $("dlg").close();
  else if (b.id === "done") {
    $("dlg").close();
  }
});
$("q").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  renderMenu();
});

function openForm() {
  $("dlgBody").innerHTML =
    `<button class="close" id="close">Tutup</button><h2>Data pemesanan</h2>
 <form id="f" novalidate>
 <label>Nama penerima<input name="nama" autocomplete="name" placeholder="Masukkan nama" required><span class="err" data-e="nama"></span></label>
 <label>Nomor WhatsApp<input name="hp" inputmode="tel" autocomplete="tel" placeholder="08123456789" required><span class="err" data-e="hp"></span></label>
 <label>Alamat lengkap<textarea name="alamat" rows="3" required></textarea><span class="err" data-e="alamat"></span></label>
 <label>Metode pembayaran<select name="bayar"><option>Bayar di tempat (COD) / depan muka</option><option>QRIS</option><option>Transfer bank</option></select></label>
 <label>Catatan untuk penjual (opsional)<input name="cat" placeholder="Misal. pedas / tidak pedas"></label>
 <div class="sum"><div class="total"><span>Total bayar</span><span>${rp(sub() + ongkir())}</span></div></div>
 <button class="cta" type="submit" disabled>Pesan sekarang</button></form>`;
  $("dlg").showModal();
  $("f").addEventListener("submit", submit);
}
function submit(e) {
  e.preventDefault();
  const f = e.target,
    v = Object.fromEntries(new FormData(f)),
    er = {};
  const first = Object.keys(er)[0];
  if (first) {
    f.elements[first].focus();
    return;
  }
  const no = "CK-" + Math.floor(1000 + Math.random() * 9000),
    total = sub() + ongkir(),
    it = items();
  cart = {};
  save();
  renderCart();
  $("dlgBody").innerHTML =
    `<h2>Pesanan diterima</h2><div class="code">${no}</div>
 <p>Terima kasih, ${v.nama.trim()}. Kami akan mengabari lewat WhatsApp ke ${v.hp}.</p>
 <div class="steps" id="st"><span class="on">Diterima</span><span>Dimasak</span><span>Diantar</span><span>Selesai</span></div>
 <div class="sum">${it.map((x) => `<div><span>${x.q}× ${x.n}</span><span>${rp(x.p * x.q)}</span></div>`).join("")}<div class="total"><span>Total (${v.bayar})</span><span>${rp(total)}</span></div></div>
 <p style="color:var(--muted);font-size:14px">Dikirim ke: ${v.alamat.trim().replace(/</g, "&lt;")}</p>
 <button class="cta" id="done">Pesan lagi</button>`;
  let s = 0;
  const st = [...document.querySelectorAll("#st span")];
  const iv = setInterval(() => {
    if (++s >= st.length || !$("dlg").open) {
      clearInterval(iv);
      return;
    }
    st[s].classList.add("on");
  }, 2500);
}
renderTabs();
renderMenu();
renderCart();
