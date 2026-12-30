'use strict';
const get = id => document.getElementById(id);
const pick = get('pick'), file = get('file'), save = get('save'), statusBox = get('status');
const original = 'b2ceaf77058877b41655c7d79de083647a9e148460dce37e22c11a5c6097ad84';
const translated = 'a437578e12a1db2b226cfd8785e758d66a0759d50fd0d6cbcd9aeb5178002a04';
let words;
function show(message, error = false) {
  statusBox.className = error ? 'error' : '';
  statusBox.textContent = message;
}
async function hash(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
}
async function init() {
  if (!window.crypto?.subtle) return show('Buka halaman HTTPS ini di Chrome atau Safari terbaru.', true);
  try {
    const response = await fetch('id.txt');
    if (!response.ok) throw Error();
    words = (await response.text()).replace(/\r/g,'').split('\n');
    if (words.length !== 2042) throw Error();
    pick.disabled = false;
    show('');
  } catch {
    show('Kamus gagal dimuat. Periksa koneksi lalu muat ulang halaman.', true);
  }
}
function translate(bytes) {
  const table = bytes.subarray(6515608, 6515608 + 106216);
  const lines = new TextDecoder().decode(table).split('\n').filter(l => l.indexOf('\t') > 0);
  if (lines.length !== words.length) throw Error();
  const data = lines.map((l,i) => l.slice(0,l.indexOf('\t')+1) + words[i] + '\n').join('');
  const encoded = new TextEncoder().encode(data);
  if (encoded.length !== 95997) throw Error();
  table.fill(10);
  table.set(encoded);
  bytes.set([14,43], 0x76efe0);
  bytes[0x8730c8] = 1;
}
pick.onclick = () => file.click();
file.onchange = async () => {
  const input = file.files[0];
  if (!input) return;
  file.value = '';
  if (!save.hidden) URL.revokeObjectURL(save.href);
  save.hidden = true;
  save.removeAttribute('href');
  if (input.size !== 40453120) return show('Ukuran salah. Ekstrak ZIP 0.5.3 lalu pilih homestead.dll asli.',true);
  pick.disabled = true;
  try {
    show('Memeriksa DLL…');
    const bytes = new Uint8Array(await input.arrayBuffer());
    const id = await hash(bytes);
    if (id === translated) return show('File ini sudah berbahasa Indonesia dan siap dipasang.');
    if (id !== original) return show('File tidak cocok. Pilih DLL asli dari ZIP standar Homestead 0.5.3.',true);
    show('Menerjemahkan dan memeriksa hasil…');
    translate(bytes);
    if (await hash(bytes) !== translated) throw Error();
    save.href = URL.createObjectURL(new Blob([bytes], {type:'application/octet-stream'}));
    save.hidden = false;
    show('Terjemahan siap. Cek Unduhan. Jika nama file berakhiran (1), ubah menjadi homestead.dll sebelum dipasang.');
    save.click();
  } catch {
    show('Proses gagal. File asli tetap utuh. Muat ulang halaman lalu pilih DLL dari penyimpanan perangkat.',true);
  } finally {
    pick.disabled = false;
  }
};
init();
