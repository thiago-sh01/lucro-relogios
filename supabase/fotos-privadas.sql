-- Deixa as fotos privadas: só abrem com você logado no site.
-- Cole no SQL Editor do Supabase e clique em "Run".
update storage.buckets set public = false where id = 'fotos';

drop policy if exists "fotos ver" on storage.objects;
create policy "fotos ver" on storage.objects
  for select to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
