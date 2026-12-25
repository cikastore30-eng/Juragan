const $ = s => document.querySelector(s);
const info = t => $('#info').textContent = t;
const cek = ({ data, error }) => { if (error) throw new Error(error.message); return data; };

// Perkecil foto jadi JPG, lebar maksimal 1200 px
async function kecilkan(file) {
  const img = await createImageBitmap(file);
  const s = Math.min(1, 1200 / img.width);
  const c = document.createElement('canvas');
  c.width = img.width * s; c.height = img.height * s;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.82));
}

async function muat() {
  const data = cek(await db.from('produk').select('*').order('created_at', { ascending: false }));
  $('#daftar').replaceChildren(...data.map(p => {
    const baris = document.createElement('div'); baris.className = 'dua';
    const nama = document.createElement('p'); nama.style.flex = 1;
    nama.textContent = `${p.nama} (Rp${Number(p.harga).toLocaleString('id-ID')})`;
    const b = document.createElement('button'); b.textContent = 'Hapus';
    b.onclick = () => confirm('Hapus akun ini?') && kerja(async () => {
      const hapus = cek(await db.from('produk').delete().eq('id', p.id).select());
      if (!hapus.length) throw new Error('Tidak diizinkan menghapus. Cek email di setup.sql.');
      cek(await db.storage.from('foto').remove([p.foto]));
      await muat(); info('Akun dihapus.');
    });
    baris.append(nama, b);
    return baris;
  }));
}

async function kerja(fungsi) {
  document.querySelectorAll('button').forEach(b => b.disabled = true);
  info('Memproses…');
  try { await fungsi(); } catch (e) { info(e.message); }
  document.querySelectorAll('button').forEach(b => b.disabled = false);
}

async function buka() {
  await muat();
  $('#masuk').hidden = true; $('#panel').hidden = false; info('Berhasil masuk.');
}

$('#masuk').onsubmit = e => {
  e.preventDefault();
  kerja(async () => {
    cek(await db.auth.signInWithPassword({ email: $('#email').value.trim(), password: $('#password').value }));
    await buka();
  });
};

$('#keluar').onclick = async () => { await db.auth.signOut(); location.reload(); };

$('#tambah').onsubmit = e => {
  e.preventDefault();
  kerja(async () => {
    const harga = Number($('#harga').value.replace(/\D/g, ''));
    if (!harga) throw new Error('Isi harga dengan angka.');
    const foto = Date.now().toString(36) + '.jpg';
    cek(await db.storage.from('foto').upload(foto, await kecilkan($('#foto').files[0]), { contentType: 'image/jpeg' }));
    cek(await db.from('produk').insert({ nama: $('#nama').value.trim(), deskripsi: $('#deskripsi').value.trim(), harga, foto }));
    e.target.reset(); await muat(); info('Akun ditambahkan.');
  });
};

db.auth.getSession().then(({ data }) => { if (data.session) kerja(buka); });
