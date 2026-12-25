-- Ganti EMAIL_ADMIN@gmail.com (5 tempat) dengan email adminmu, huruf kecil semua
create table public.produk (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  deskripsi text not null,
  harga bigint not null check (harga > 0),
  foto text not null,
  created_at timestamptz not null default now()
);
alter table public.produk enable row level security;
grant select on public.produk to anon, authenticated;
grant insert, delete on public.produk to authenticated;

create policy "semua lihat" on public.produk for select using (true);
create policy "admin tambah" on public.produk for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'EMAIL_ADMIN@gmail.com');
create policy "admin hapus" on public.produk for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'EMAIL_ADMIN@gmail.com');

insert into storage.buckets (id, name, public) values ('foto', 'foto', true);
create policy "admin upload foto" on storage.objects for insert to authenticated
  with check (bucket_id = 'foto' and (auth.jwt() ->> 'email') = 'EMAIL_ADMIN@gmail.com');
create policy "admin lihat foto" on storage.objects for select to authenticated
  using (bucket_id = 'foto' and (auth.jwt() ->> 'email') = 'EMAIL_ADMIN@gmail.com');
create policy "admin hapus foto" on storage.objects for delete to authenticated
  using (bucket_id = 'foto' and (auth.jwt() ->> 'email') = 'EMAIL_ADMIN@gmail.com');
