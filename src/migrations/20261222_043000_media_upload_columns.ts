import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Sinkronisasi skema tabel "media" dengan runtime @payloadcms/db-postgres 3.97.
 *
 * Latar belakang: migrasi awal (20261217_141833_initial_schema) dibuat dengan
 * versi dependensi yang lebih lama, sehingga tabel media tidak memiliki dua
 * kolom yang kini di-SELECT runtime untuk upload collection (kolom "prefix"
 * dan "_objectkey" dari integrasi storage S3). Akibatnya setiap permintaan
 * daftar media gagal dengan error PostgreSQL 42703 (column does not exist).
 *
 * SQL sengaja idempoten (IF NOT EXISTS) agar aman dijalankan berulang dan
 * tetap sukses bila kolom sudah ditambahkan manual via Supabase SQL Editor.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "prefix" varchar;
  ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // Sengaja tidak menghapus kolom (no-op): menghindari risiko kehilangan data
  // pada rollback, karena kedua kolom ini dipakai runtime upload.
  await db.execute(sql`SELECT 1;`)
}
