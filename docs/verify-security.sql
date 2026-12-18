-- ============================================================
-- VERIFIKASI KEAMANAN DATABASE — jalankan di Supabase SQL Editor
-- SETELAH "npm run db:migrate" sukses.
-- Bandingkan hasil dengan kolom "harapan".
-- ============================================================

-- 1. Jumlah tabel di schema public           (harapan: 78)
SELECT count(*) AS jumlah_tabel FROM pg_tables WHERE schemaname = 'public';

-- 2. Tabel TANPA RLS                          (harapan: 0)
SELECT count(*) AS tabel_tanpa_rls
FROM pg_tables WHERE schemaname = 'public' AND NOT rowsecurity;

-- 3. Policy publik                            (harapan: 0)
SELECT count(*) AS policy_publik FROM pg_policies WHERE schemaname = 'public';

-- 4. Grant tabel ke role publik               (harapan: 0)
SELECT count(*) AS grant_tabel_publik
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND grantee IN ('anon', 'authenticated', 'service_role', 'PUBLIC');

-- 5. Grant sequence ke role publik            (harapan: 0)
SELECT count(*) AS grant_sequence_publik
FROM information_schema.role_usage_grants
WHERE object_schema = 'public'
  AND grantee IN ('anon', 'authenticated', 'service_role', 'PUBLIC');

-- 6. USAGE schema public untuk role Data API  (harapan: false, false, false)
SELECT
  has_schema_privilege('anon', 'public', 'USAGE')          AS anon_schema,
  has_schema_privilege('authenticated', 'public', 'USAGE') AS authenticated_schema,
  has_schema_privilege('service_role', 'public', 'USAGE')  AS service_role_schema;

-- 7. Default privileges buatan postgres yang tersisa ke role publik
--    (harapan: 0 — objek baru tidak lagi otomatis terbuka)
SELECT count(*) AS default_acl_publik
FROM pg_default_acl d
JOIN pg_roles r ON d.defaclrole = r.oid
WHERE r.rolname = 'postgres';

-- 8. Riwayat migrasi                          (harapan: 20261217_141833_initial_schema, batch 1)
SELECT name, batch, created_at FROM payload_migrations ORDER BY id;

-- 9. PROBE NYATA — anon mencoba membaca tabel users
--    HARAPAN: ERROR — permission denied / relation does not exist
SET ROLE anon;
SELECT count(*) FROM users;
RESET ROLE;
