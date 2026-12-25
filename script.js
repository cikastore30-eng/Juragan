const WA = 'https://wa.me/6281219423302';
const link = t => WA + '?text=' + encodeURIComponent(t);
const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');
const $ = s => document.querySelector(s);
let produk = [];

document.querySelectorAll('[data-wa]').forEach(a => a.href = link(a.dataset.wa));
const pesan = p => link(`Halo Juragan, saya mau beli akun "${p.nama}" seharga ${rp(p.harga)}.`);

function tombol(teks, kelas) {
  const b = document.createElement('button');
  b.className = kelas; b.textContent = teks; return b;
}

function tampil() {
  const q = $('#cari').value.toLowerCase();
  const [min, max] = ($('#harga').value || '0-1e12').split('-').map(Number);
  const u = $('#urut').value;
  const list = produk
    .filter(p => (p.nama + p.deskripsi).toLowerCase().includes(q) && p.harga >= min && p.harga <= max)
    .sort((a, b) => u === 'murah' ? a.harga - b.harga : u === 'mahal' ? b.harga - a.harga : b.waktu - a.waktu);
  $('#jumlah').textContent = list.length ? list.length + ' akun ditemukan' : 'Belum ada akun yang cocok.';
  $('#grid').replaceChildren(...list.map(p => {
    const k = document.createElement('article'); k.className = 'kartu';
    const img = new Image(); img.src = p.foto; img.alt = p.nama; img.loading = 'lazy';
    const isi = document.createElement('div'); isi.className = 'isi';
    const nama = document.createElement('b'); nama.textContent = p.nama;
    const harga = document.createElement('strong'); harga.textContent = rp(p.harga);
    const aksi = document.createElement('div'); aksi.className = 'aksi';
    const d = tombol('Detail', 'sec'); d.onclick = () => detail(p);
    const beli = document.createElement('a'); beli.className = 'btn'; beli.textContent = 'Beli'; beli.href = pesan(p);
    aksi.append(d, beli); isi.append(nama, harga, aksi); k.append(img, isi);
    return k;
  }));
}

function detail(p) {
  const d = $('#detail');
  d.querySelector('img').src = p.foto;
  d.querySelector('h3').textContent = p.nama;
  d.querySelector('p').textContent = p.deskripsi;
  d.querySelector('strong').textContent = rp(p.harga);
  d.querySelector('a').href = pesan(p);
  d.showModal();
}

['#cari', '#harga', '#urut'].forEach(s => $(s).addEventListener('input', tampil));
db.from('produk').select('*').order('created_at', { ascending: false })
  .then(({ data, error }) => {
    if (error) throw error;
    produk = data.map(p => ({ ...p, foto: urlFoto(p.foto), waktu: Date.parse(p.created_at) }));
    tampil();
  })
  .catch(() => $('#jumlah').textContent = 'Daftar akun gagal dimuat. Coba muat ulang.');
