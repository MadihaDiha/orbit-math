-- =====================================================================
-- ORBIT MATH — 0005_rmt.sql
-- Rigorous Mathematical Thinking (RMT.md): menyimpan jurnal refleksi,
-- isian "Pikirkan dulu", rencana, strategi, dan label kesalahan
-- (Input / Elaborasi / Output).
--
-- MIGRASI AMAN: hanya MENAMBAH satu tabel + satu fungsi.
-- Tidak mengubah atau menghapus tabel/data yang sudah ada, dan aman dijalankan ulang.
-- =====================================================================

create table if not exists public.rmt_entries (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  kind        text not null check (kind in ('reflection','plan','error','strategy','think')),
  ref         text not null,
  payload     jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists rmt_entries_user_idx on public.rmt_entries (user_id, created_at desc);
create index if not exists rmt_entries_kind_idx on public.rmt_entries (kind, ref);

-- RLS: siswa hanya bisa MEMBACA datanya sendiri; menulis hanya lewat fungsi di bawah.
alter table public.rmt_entries enable row level security;
drop policy if exists "own rmt read" on public.rmt_entries;
create policy "own rmt read" on public.rmt_entries for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.rmt_entries from anon, authenticated;
revoke select on public.rmt_entries from anon;

-- Mencatat satu entri RMT milik siswa yang sedang login.
create or replace function public.log_rmt_entry(p_kind text, p_ref text, p_payload jsonb)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'not_authenticated'; end if;
  if p_kind is null or p_kind not in ('reflection','plan','error','strategy','think') then
    raise exception 'invalid_kind';
  end if;
  if p_ref is null or length(p_ref) = 0 or length(p_ref) > 80 then raise exception 'invalid_ref'; end if;
  if p_payload is null or jsonb_typeof(p_payload) <> 'object' then raise exception 'invalid_payload'; end if;
  if length(p_payload::text) > 4000 then raise exception 'payload_too_large'; end if;

  -- Batas wajar agar tabel tidak dibanjiri: maks. 300 entri per siswa per hari.
  if (select count(*) from public.rmt_entries
      where user_id = v_uid and created_at > now() - interval '1 day') >= 300 then
    raise exception 'rate_limited';
  end if;

  insert into public.rmt_entries (user_id, kind, ref, payload) values (v_uid, p_kind, p_ref, p_payload);
  return true;
end;
$$;

revoke all on function public.log_rmt_entry(text, text, jsonb) from public, anon;
grant execute on function public.log_rmt_entry(text, text, jsonb) to authenticated;
