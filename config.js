// Isi dari Supabase. Hanya pakai key "publishable" atau "anon", JANGAN "service_role".
const SUPABASE_URL = 'https://anevartsogtjcapwuwdn.supabase.co';
const SUPABASE_KEY = 'ISI-PUBLISHABLE-KEY';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const urlFoto = path => db.storage.from('foto').getPublicUrl(path).data.publicUrl;
