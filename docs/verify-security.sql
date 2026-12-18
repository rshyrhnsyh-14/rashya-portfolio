-- ============================================================================
-- VERIFIKASI KEAMANAN DATABASE — RASHYA PORTFOLIO
-- Cara pakai : Supabase Dashboard -> SQL Editor -> New query -> tempel seluruh
--              isi file ini -> Run (tidak mengubah apa pun, hanya membaca).
-- Kapan      : setelah `npm run db:migrate` sukses.
-- Referensi  : src/migrations/20261217_141833_initial_schema.ts
--              (blok SECURITY HARDENING di akhir fungsi up()).
-- ============================================================================

-- 1) Jumlah tabel di skema public
--    HARAPAN: 78
SELECT count(*) AS jumlah_tabel_public
FROM pg_tables
WHERE schemaname = 'public';

-- 2) Tabel yang BELUM aktif Row Level Security
--    HARAPAN: 0 baris
SELECT tablename
FROM pg_tables
WHERE schemaname = 'public'
  AND rowsecurity = false
ORDER BY tablename;

-- 3) Jumlah policy RLS di skema public
--    HARAPAN: 0 — RLS aktif tanpa policy berarti "tolak semua baris" untuk
--    role non-BYPASSRLS; satu-satunya akses adalah Payload lewat role postgres.
SELECT count(*) AS jumlah_policy
FROM pg_policies
WHERE schemaname = 'public';

-- 4) Sisa hak akses role Data API (anon/authenticated/service_role/PUBLIC)
--    pada tabel public — dibaca langsung dari ACL (ground truth).
--    HARAPAN: 0 baris
SELECT c.relname AS table_name,
       COALESCE(r.rolname, 'public') AS grantee,
       a.privilege_type
FROM pg_class c
CROSS JOIN LATERAL aclexplode(c.relacl) AS a
LEFT JOIN pg_roles r ON r.oid = a.grantee
WHERE c.relnamespace = 'public'::regnamespace
  AND c.relkind = 'r'
  AND COALESCE(r.rolname, 'public') IN ('anon', 'authenticated', 'service_role', 'public')
ORDER BY c.relname, 2;

-- 5) Sisa hak akses role Data API pada sequence public
--    HARAPAN: 0 baris
SELECT c.relname AS object_name,
       COALESCE(r.rolname, 'public') AS grantee,
       a.privilege_type
FROM pg_class c
CROSS JOIN LATERAL aclexplode(c.relacl) AS a
LEFT JOIN pg_roles r ON r.oid = a.grantee
WHERE c.relnamespace = 'public'::regnamespace
  AND c.relkind = 'S'
  AND COALESCE(r.rolname, 'public') IN ('anon', 'authenticated', 'service_role', 'public')
ORDER BY c.relname, 2;

-- 6) Sisa hak akses role Data API pada skema public itu sendiri
--    HARAPAN: 0 baris
SELECT COALESCE(r.rolname, 'public') AS grantee,
       a.privilege_type
FROM pg_namespace n
CROSS JOIN LATERAL aclexplode(n.nspacl) AS a
LEFT JOIN pg_roles r ON r.oid = a.grantee
WHERE n.nspname = 'public'
  AND COALESCE(r.rolname, 'public') IN ('anon', 'authenticated', 'service_role', 'public')
ORDER BY 1;
