// Isi dari Supabase. Hanya pakai key "publishable" atau "anon", JANGAN "service_role".
const SUPABASE_URL = 'https://anevartsogtjcapwuwdn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_q-j78BNX5hfQ8haRmm_cAw_jEEpA8TM';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const urlFoto = path => db.storage.from('foto').getPublicUrl(path).data.publicUrl;
const EMAIL_ADMIN = 'cikastore3.0@gmail.com'; // ganti dengan email user admin di Supabase
