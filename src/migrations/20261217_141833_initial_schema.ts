import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('administrator', 'editor');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_social_links_items_platform" AS ENUM('github', 'linkedin', 'instagram', 'twitter', 'dribbble', 'youtube', 'email', 'globe');
  CREATE TYPE "public"."enum_contact_settings_availability_status" AS ENUM('open_to_work', 'open_to_freelance', 'busy', 'not_available', 'custom');
  CREATE TABLE "users_sessions" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "created_at" timestamp(3) with time zone,
        "expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
        "id" serial PRIMARY KEY NOT NULL,
        "full_name" varchar,
        "role" "enum_users_role" DEFAULT 'administrator',
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "email" varchar NOT NULL,
        "reset_password_token" varchar,
        "reset_password_expiration" timestamp(3) with time zone,
        "salt" varchar,
        "hash" varchar,
        "reset_password_requested_at" timestamp(3) with time zone,
        "login_attempts" numeric DEFAULT 0,
        "lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
        "id" serial PRIMARY KEY NOT NULL,
        "alt" varchar NOT NULL,
        "caption" varchar,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "url" varchar,
        "thumbnail_u_r_l" varchar,
        "filename" varchar,
        "mime_type" varchar,
        "filesize" numeric,
        "width" numeric,
        "height" numeric,
        "focal_x" numeric,
        "focal_y" numeric,
        "sizes_thumbnail_url" varchar,
        "sizes_thumbnail_width" numeric,
        "sizes_thumbnail_height" numeric,
        "sizes_thumbnail_mime_type" varchar,
        "sizes_thumbnail_filesize" numeric,
        "sizes_thumbnail_filename" varchar,
        "sizes_card_url" varchar,
        "sizes_card_width" numeric,
        "sizes_card_height" numeric,
        "sizes_card_mime_type" varchar,
        "sizes_card_filesize" numeric,
        "sizes_card_filename" varchar,
        "sizes_large_url" varchar,
        "sizes_large_width" numeric,
        "sizes_large_height" numeric,
        "sizes_large_mime_type" varchar,
        "sizes_large_filesize" numeric,
        "sizes_large_filename" varchar
  );
  
  CREATE TABLE "projects_technologies" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "name" varchar
  );
  
  CREATE TABLE "projects" (
        "id" serial PRIMARY KEY NOT NULL,
        "title" varchar,
        "slug" varchar,
        "short_description" varchar,
        "detailed_description" varchar,
        "thumbnail_id" integer,
        "category" varchar,
        "project_url" varchar,
        "repository_url" varchar,
        "featured" boolean DEFAULT false,
        "display_order" numeric DEFAULT 0,
        "meta_title" varchar,
        "meta_description" varchar,
        "og_image_id" integer,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone,
        "_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_rels" (
        "id" serial PRIMARY KEY NOT NULL,
        "order" integer,
        "parent_id" integer NOT NULL,
        "path" varchar NOT NULL,
        "media_id" integer
  );
  
  CREATE TABLE "_projects_v_version_technologies" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "name" varchar,
        "_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
        "id" serial PRIMARY KEY NOT NULL,
        "parent_id" integer,
        "version_title" varchar,
        "version_slug" varchar,
        "version_short_description" varchar,
        "version_detailed_description" varchar,
        "version_thumbnail_id" integer,
        "version_category" varchar,
        "version_project_url" varchar,
        "version_repository_url" varchar,
        "version_featured" boolean DEFAULT false,
        "version_display_order" numeric DEFAULT 0,
        "version_meta_title" varchar,
        "version_meta_description" varchar,
        "version_og_image_id" integer,
        "version_updated_at" timestamp(3) with time zone,
        "version_created_at" timestamp(3) with time zone,
        "version_deleted_at" timestamp(3) with time zone,
        "version__status" "enum__projects_v_version_status" DEFAULT 'draft',
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "latest" boolean
  );
  
  CREATE TABLE "_projects_v_rels" (
        "id" serial PRIMARY KEY NOT NULL,
        "order" integer,
        "parent_id" integer NOT NULL,
        "path" varchar NOT NULL,
        "media_id" integer
  );
  
  CREATE TABLE "skills" (
        "id" serial PRIMARY KEY NOT NULL,
        "name" varchar NOT NULL,
        "category" varchar NOT NULL,
        "description" varchar,
        "icon" varchar,
        "proficiency_label" varchar,
        "display_order" numeric DEFAULT 0,
        "visible" boolean DEFAULT true,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "experiences" (
        "id" serial PRIMARY KEY NOT NULL,
        "position" varchar NOT NULL,
        "organization" varchar NOT NULL,
        "description" varchar,
        "start_date" timestamp(3) with time zone NOT NULL,
        "end_date" timestamp(3) with time zone,
        "currently_active" boolean DEFAULT false,
        "media_id" integer,
        "display_order" numeric DEFAULT 0,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "education" (
        "id" serial PRIMARY KEY NOT NULL,
        "institution" varchar NOT NULL,
        "degree" varchar NOT NULL,
        "field_of_study" varchar,
        "description" varchar,
        "start_date" timestamp(3) with time zone NOT NULL,
        "end_date" timestamp(3) with time zone,
        "display_order" numeric DEFAULT 0,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "certificates" (
        "id" serial PRIMARY KEY NOT NULL,
        "name" varchar NOT NULL,
        "issuer" varchar NOT NULL,
        "credential_id" varchar,
        "credential_url" varchar,
        "issue_date" timestamp(3) with time zone NOT NULL,
        "expiration_date" timestamp(3) with time zone,
        "image_id" integer,
        "description" varchar,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "articles_tags" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "tag" varchar
  );
  
  CREATE TABLE "articles" (
        "id" serial PRIMARY KEY NOT NULL,
        "title" varchar,
        "slug" varchar,
        "excerpt" varchar,
        "content" jsonb,
        "cover_image_id" integer,
        "category" varchar,
        "author" varchar,
        "published_date" timestamp(3) with time zone,
        "meta_title" varchar,
        "meta_description" varchar,
        "og_image_id" integer,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone,
        "_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_articles_v_version_tags" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "tag" varchar,
        "_uuid" varchar
  );
  
  CREATE TABLE "_articles_v" (
        "id" serial PRIMARY KEY NOT NULL,
        "parent_id" integer,
        "version_title" varchar,
        "version_slug" varchar,
        "version_excerpt" varchar,
        "version_content" jsonb,
        "version_cover_image_id" integer,
        "version_category" varchar,
        "version_author" varchar,
        "version_published_date" timestamp(3) with time zone,
        "version_meta_title" varchar,
        "version_meta_description" varchar,
        "version_og_image_id" integer,
        "version_updated_at" timestamp(3) with time zone,
        "version_created_at" timestamp(3) with time zone,
        "version_deleted_at" timestamp(3) with time zone,
        "version__status" "enum__articles_v_version_status" DEFAULT 'draft',
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "latest" boolean
  );
  
  CREATE TABLE "pages_blocks_hero" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "kicker" varchar,
        "title" varchar,
        "annotated_word" varchar,
        "subtitle" varchar,
        "primary_cta_label" varchar,
        "primary_cta_href" varchar,
        "secondary_cta_label" varchar,
        "secondary_cta_href" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_projects" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Featured Projects',
        "limit" numeric DEFAULT 6,
        "show_view_all" boolean DEFAULT true,
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_skills" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Skills',
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_experience" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Experience',
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_education" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Education',
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_certificates" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Certificates',
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_features_items" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar,
        "description" varchar,
        "lottie_id" integer
  );
  
  CREATE TABLE "pages_blocks_features" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Features',
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_articles" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Journal',
        "limit" numeric DEFAULT 3,
        "show_view_all" boolean DEFAULT true,
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Contact',
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar,
        "content" jsonb,
        "block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar,
        "text" varchar,
        "button_label" varchar,
        "button_href" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "pages" (
        "id" serial PRIMARY KEY NOT NULL,
        "title" varchar,
        "slug" varchar,
        "published_date" timestamp(3) with time zone,
        "meta_title" varchar,
        "meta_description" varchar,
        "og_image_id" integer,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "deleted_at" timestamp(3) with time zone,
        "_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "kicker" varchar,
        "title" varchar,
        "annotated_word" varchar,
        "subtitle" varchar,
        "primary_cta_label" varchar,
        "primary_cta_href" varchar,
        "secondary_cta_label" varchar,
        "secondary_cta_href" varchar,
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_projects" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Featured Projects',
        "limit" numeric DEFAULT 6,
        "show_view_all" boolean DEFAULT true,
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_skills" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Skills',
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_experience" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Experience',
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_education" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Education',
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certificates" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Certificates',
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_features_items" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "title" varchar,
        "description" varchar,
        "lottie_id" integer,
        "_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_features" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Features',
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_articles" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Journal',
        "limit" numeric DEFAULT 3,
        "show_view_all" boolean DEFAULT true,
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Contact',
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar,
        "content" jsonb,
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar,
        "text" varchar,
        "button_label" varchar,
        "button_href" varchar,
        "_uuid" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
        "id" serial PRIMARY KEY NOT NULL,
        "parent_id" integer,
        "version_title" varchar,
        "version_slug" varchar,
        "version_published_date" timestamp(3) with time zone,
        "version_meta_title" varchar,
        "version_meta_description" varchar,
        "version_og_image_id" integer,
        "version_updated_at" timestamp(3) with time zone,
        "version_created_at" timestamp(3) with time zone,
        "version_deleted_at" timestamp(3) with time zone,
        "version__status" "enum__pages_v_version_status" DEFAULT 'draft',
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "latest" boolean
  );
  
  CREATE TABLE "contact_messages" (
        "id" serial PRIMARY KEY NOT NULL,
        "sender_name" varchar NOT NULL,
        "email" varchar NOT NULL,
        "subject" varchar,
        "message" varchar NOT NULL,
        "read" boolean DEFAULT false,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
        "id" serial PRIMARY KEY NOT NULL,
        "key" varchar NOT NULL,
        "data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
        "id" serial PRIMARY KEY NOT NULL,
        "global_slug" varchar,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
        "id" serial PRIMARY KEY NOT NULL,
        "order" integer,
        "parent_id" integer NOT NULL,
        "path" varchar NOT NULL,
        "users_id" integer,
        "media_id" integer,
        "projects_id" integer,
        "skills_id" integer,
        "experiences_id" integer,
        "education_id" integer,
        "certificates_id" integer,
        "articles_id" integer,
        "pages_id" integer,
        "contact_messages_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
        "id" serial PRIMARY KEY NOT NULL,
        "key" varchar,
        "value" jsonb,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
        "id" serial PRIMARY KEY NOT NULL,
        "order" integer,
        "parent_id" integer NOT NULL,
        "path" varchar NOT NULL,
        "users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
        "id" serial PRIMARY KEY NOT NULL,
        "name" varchar,
        "batch" numeric,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "site_name" varchar DEFAULT 'RASHYA' NOT NULL,
        "monogram" varchar DEFAULT 'R' NOT NULL,
        "tagline" varchar,
        "site_description" varchar,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_settings_blocks_hero" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "kicker" varchar,
        "title" varchar NOT NULL,
        "annotated_word" varchar,
        "subtitle" varchar,
        "primary_cta_label" varchar,
        "primary_cta_href" varchar,
        "secondary_cta_label" varchar,
        "secondary_cta_href" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_about" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_projects" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Featured Projects',
        "limit" numeric DEFAULT 6,
        "show_view_all" boolean DEFAULT true,
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_skills" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Skills',
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_experience" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Experience',
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_education" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Education',
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_certificates" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Certificates',
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_features_items" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar NOT NULL,
        "description" varchar,
        "lottie_id" integer
  );
  
  CREATE TABLE "homepage_settings_blocks_features" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Features',
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_articles" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Journal',
        "limit" numeric DEFAULT 3,
        "show_view_all" boolean DEFAULT true,
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_contact" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar DEFAULT 'Contact',
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_text" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar,
        "content" jsonb NOT NULL,
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings_blocks_cta" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "enabled" boolean DEFAULT true,
        "heading" varchar NOT NULL,
        "text" varchar,
        "button_label" varchar,
        "button_href" varchar,
        "block_name" varchar
  );
  
  CREATE TABLE "homepage_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_profile_highlights" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "text" varchar NOT NULL
  );
  
  CREATE TABLE "about_profile" (
        "id" serial PRIMARY KEY NOT NULL,
        "full_name" varchar,
        "role" varchar,
        "location" varchar,
        "short_bio" varchar,
        "long_bio" jsonb,
        "portrait_id" integer,
        "resume_url" varchar,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navigation_settings_links" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "label" varchar NOT NULL,
        "href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_settings_links" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "label" varchar NOT NULL,
        "href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "copyright_line" varchar,
        "footer_note" varchar,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "social_links_items" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "platform" "enum_social_links_items_platform" NOT NULL,
        "url" varchar NOT NULL,
        "label" varchar
  );
  
  CREATE TABLE "social_links" (
        "id" serial PRIMARY KEY NOT NULL,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "theme_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "enable_vanta" boolean DEFAULT true,
        "enable_loading_screen" boolean DEFAULT true,
        "enable_animations" boolean DEFAULT true,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "seo_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "default_title" varchar,
        "default_description" varchar,
        "og_image_id" integer,
        "twitter_handle" varchar,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_settings" (
        "id" serial PRIMARY KEY NOT NULL,
        "email" varchar,
        "phone" varchar,
        "location" varchar,
        "availability_status" "enum_contact_settings_availability_status",
        "custom_availability_label" varchar,
        "show_contact_form" boolean DEFAULT true,
        "form_note" varchar,
        "updated_at" timestamp(3) with time zone,
        "created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_technologies" ADD CONSTRAINT "projects_technologies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_technologies" ADD CONSTRAINT "_projects_v_version_technologies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_og_image_id_media_id_fk" FOREIGN KEY ("version_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experiences" ADD CONSTRAINT "experiences_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_tags" ADD CONSTRAINT "articles_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_version_tags" ADD CONSTRAINT "_articles_v_version_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_og_image_id_media_id_fk" FOREIGN KEY ("version_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about" ADD CONSTRAINT "pages_blocks_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_projects" ADD CONSTRAINT "pages_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_skills" ADD CONSTRAINT "pages_blocks_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_experience" ADD CONSTRAINT "pages_blocks_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_education" ADD CONSTRAINT "pages_blocks_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certificates" ADD CONSTRAINT "pages_blocks_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_lottie_id_media_id_fk" FOREIGN KEY ("lottie_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_articles" ADD CONSTRAINT "pages_blocks_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact" ADD CONSTRAINT "pages_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text" ADD CONSTRAINT "pages_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about" ADD CONSTRAINT "_pages_v_blocks_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_projects" ADD CONSTRAINT "_pages_v_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_skills" ADD CONSTRAINT "_pages_v_blocks_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_experience" ADD CONSTRAINT "_pages_v_blocks_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_education" ADD CONSTRAINT "_pages_v_blocks_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certificates" ADD CONSTRAINT "_pages_v_blocks_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features_items" ADD CONSTRAINT "_pages_v_blocks_features_items_lottie_id_media_id_fk" FOREIGN KEY ("lottie_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features_items" ADD CONSTRAINT "_pages_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features" ADD CONSTRAINT "_pages_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_articles" ADD CONSTRAINT "_pages_v_blocks_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact" ADD CONSTRAINT "_pages_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text" ADD CONSTRAINT "_pages_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_og_image_id_media_id_fk" FOREIGN KEY ("version_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experiences_fk" FOREIGN KEY ("experiences_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_education_fk" FOREIGN KEY ("education_id") REFERENCES "public"."education"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certificates_fk" FOREIGN KEY ("certificates_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_messages_fk" FOREIGN KEY ("contact_messages_id") REFERENCES "public"."contact_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_hero" ADD CONSTRAINT "homepage_settings_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_about" ADD CONSTRAINT "homepage_settings_blocks_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_projects" ADD CONSTRAINT "homepage_settings_blocks_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_skills" ADD CONSTRAINT "homepage_settings_blocks_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_experience" ADD CONSTRAINT "homepage_settings_blocks_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_education" ADD CONSTRAINT "homepage_settings_blocks_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_certificates" ADD CONSTRAINT "homepage_settings_blocks_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_features_items" ADD CONSTRAINT "homepage_settings_blocks_features_items_lottie_id_media_id_fk" FOREIGN KEY ("lottie_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_features_items" ADD CONSTRAINT "homepage_settings_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_features" ADD CONSTRAINT "homepage_settings_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_articles" ADD CONSTRAINT "homepage_settings_blocks_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_contact" ADD CONSTRAINT "homepage_settings_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_text" ADD CONSTRAINT "homepage_settings_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_blocks_cta" ADD CONSTRAINT "homepage_settings_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_profile_highlights" ADD CONSTRAINT "about_profile_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_profile" ADD CONSTRAINT "about_profile_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_settings_links" ADD CONSTRAINT "navigation_settings_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_settings_links" ADD CONSTRAINT "footer_settings_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "social_links_items" ADD CONSTRAINT "social_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "projects_technologies_order_idx" ON "projects_technologies" USING btree ("_order");
  CREATE INDEX "projects_technologies_parent_id_idx" ON "projects_technologies" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_thumbnail_idx" ON "projects" USING btree ("thumbnail_id");
  CREATE INDEX "projects_og_image_idx" ON "projects" USING btree ("og_image_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects_deleted_at_idx" ON "projects" USING btree ("deleted_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_technologies_order_idx" ON "_projects_v_version_technologies" USING btree ("_order");
  CREATE INDEX "_projects_v_version_technologies_parent_id_idx" ON "_projects_v_version_technologies" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_thumbnail_idx" ON "_projects_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_projects_v_version_version_og_image_idx" ON "_projects_v" USING btree ("version_og_image_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version_deleted_at_idx" ON "_projects_v" USING btree ("version_deleted_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "skills_updated_at_idx" ON "skills" USING btree ("updated_at");
  CREATE INDEX "skills_created_at_idx" ON "skills" USING btree ("created_at");
  CREATE INDEX "skills_deleted_at_idx" ON "skills" USING btree ("deleted_at");
  CREATE INDEX "experiences_media_idx" ON "experiences" USING btree ("media_id");
  CREATE INDEX "experiences_updated_at_idx" ON "experiences" USING btree ("updated_at");
  CREATE INDEX "experiences_created_at_idx" ON "experiences" USING btree ("created_at");
  CREATE INDEX "experiences_deleted_at_idx" ON "experiences" USING btree ("deleted_at");
  CREATE INDEX "education_updated_at_idx" ON "education" USING btree ("updated_at");
  CREATE INDEX "education_created_at_idx" ON "education" USING btree ("created_at");
  CREATE INDEX "education_deleted_at_idx" ON "education" USING btree ("deleted_at");
  CREATE INDEX "certificates_image_idx" ON "certificates" USING btree ("image_id");
  CREATE INDEX "certificates_updated_at_idx" ON "certificates" USING btree ("updated_at");
  CREATE INDEX "certificates_created_at_idx" ON "certificates" USING btree ("created_at");
  CREATE INDEX "certificates_deleted_at_idx" ON "certificates" USING btree ("deleted_at");
  CREATE INDEX "articles_tags_order_idx" ON "articles_tags" USING btree ("_order");
  CREATE INDEX "articles_tags_parent_id_idx" ON "articles_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_cover_image_idx" ON "articles" USING btree ("cover_image_id");
  CREATE INDEX "articles_og_image_idx" ON "articles" USING btree ("og_image_id");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles_deleted_at_idx" ON "articles" USING btree ("deleted_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "_articles_v_version_tags_order_idx" ON "_articles_v_version_tags" USING btree ("_order");
  CREATE INDEX "_articles_v_version_tags_parent_id_idx" ON "_articles_v_version_tags" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v" USING btree ("version_slug");
  CREATE INDEX "_articles_v_version_version_cover_image_idx" ON "_articles_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_articles_v_version_version_og_image_idx" ON "_articles_v" USING btree ("version_og_image_id");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version_deleted_at_idx" ON "_articles_v" USING btree ("version_deleted_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_order_idx" ON "pages_blocks_about" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_parent_id_idx" ON "pages_blocks_about" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_path_idx" ON "pages_blocks_about" USING btree ("_path");
  CREATE INDEX "pages_blocks_projects_order_idx" ON "pages_blocks_projects" USING btree ("_order");
  CREATE INDEX "pages_blocks_projects_parent_id_idx" ON "pages_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_projects_path_idx" ON "pages_blocks_projects" USING btree ("_path");
  CREATE INDEX "pages_blocks_skills_order_idx" ON "pages_blocks_skills" USING btree ("_order");
  CREATE INDEX "pages_blocks_skills_parent_id_idx" ON "pages_blocks_skills" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_skills_path_idx" ON "pages_blocks_skills" USING btree ("_path");
  CREATE INDEX "pages_blocks_experience_order_idx" ON "pages_blocks_experience" USING btree ("_order");
  CREATE INDEX "pages_blocks_experience_parent_id_idx" ON "pages_blocks_experience" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_experience_path_idx" ON "pages_blocks_experience" USING btree ("_path");
  CREATE INDEX "pages_blocks_education_order_idx" ON "pages_blocks_education" USING btree ("_order");
  CREATE INDEX "pages_blocks_education_parent_id_idx" ON "pages_blocks_education" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_education_path_idx" ON "pages_blocks_education" USING btree ("_path");
  CREATE INDEX "pages_blocks_certificates_order_idx" ON "pages_blocks_certificates" USING btree ("_order");
  CREATE INDEX "pages_blocks_certificates_parent_id_idx" ON "pages_blocks_certificates" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certificates_path_idx" ON "pages_blocks_certificates" USING btree ("_path");
  CREATE INDEX "pages_blocks_features_items_order_idx" ON "pages_blocks_features_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_items_parent_id_idx" ON "pages_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_items_lottie_idx" ON "pages_blocks_features_items" USING btree ("lottie_id");
  CREATE INDEX "pages_blocks_features_order_idx" ON "pages_blocks_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_parent_id_idx" ON "pages_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_path_idx" ON "pages_blocks_features" USING btree ("_path");
  CREATE INDEX "pages_blocks_articles_order_idx" ON "pages_blocks_articles" USING btree ("_order");
  CREATE INDEX "pages_blocks_articles_parent_id_idx" ON "pages_blocks_articles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_articles_path_idx" ON "pages_blocks_articles" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_order_idx" ON "pages_blocks_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_parent_id_idx" ON "pages_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_path_idx" ON "pages_blocks_contact" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_order_idx" ON "pages_blocks_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_parent_id_idx" ON "pages_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_path_idx" ON "pages_blocks_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_og_image_idx" ON "pages" USING btree ("og_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages_deleted_at_idx" ON "pages" USING btree ("deleted_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_order_idx" ON "_pages_v_blocks_about" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_parent_id_idx" ON "_pages_v_blocks_about" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_path_idx" ON "_pages_v_blocks_about" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_projects_order_idx" ON "_pages_v_blocks_projects" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_projects_parent_id_idx" ON "_pages_v_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_projects_path_idx" ON "_pages_v_blocks_projects" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_skills_order_idx" ON "_pages_v_blocks_skills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_skills_parent_id_idx" ON "_pages_v_blocks_skills" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_skills_path_idx" ON "_pages_v_blocks_skills" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_experience_order_idx" ON "_pages_v_blocks_experience" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_experience_parent_id_idx" ON "_pages_v_blocks_experience" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_experience_path_idx" ON "_pages_v_blocks_experience" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_education_order_idx" ON "_pages_v_blocks_education" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_education_parent_id_idx" ON "_pages_v_blocks_education" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_education_path_idx" ON "_pages_v_blocks_education" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_certificates_order_idx" ON "_pages_v_blocks_certificates" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certificates_parent_id_idx" ON "_pages_v_blocks_certificates" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certificates_path_idx" ON "_pages_v_blocks_certificates" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_features_items_order_idx" ON "_pages_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_items_parent_id_idx" ON "_pages_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_items_lottie_idx" ON "_pages_v_blocks_features_items" USING btree ("lottie_id");
  CREATE INDEX "_pages_v_blocks_features_order_idx" ON "_pages_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_parent_id_idx" ON "_pages_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_path_idx" ON "_pages_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_articles_order_idx" ON "_pages_v_blocks_articles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_articles_parent_id_idx" ON "_pages_v_blocks_articles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_articles_path_idx" ON "_pages_v_blocks_articles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_order_idx" ON "_pages_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_parent_id_idx" ON "_pages_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_path_idx" ON "_pages_v_blocks_contact" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_order_idx" ON "_pages_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_parent_id_idx" ON "_pages_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_path_idx" ON "_pages_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_og_image_idx" ON "_pages_v" USING btree ("version_og_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version_deleted_at_idx" ON "_pages_v" USING btree ("version_deleted_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "contact_messages_updated_at_idx" ON "contact_messages" USING btree ("updated_at");
  CREATE INDEX "contact_messages_created_at_idx" ON "contact_messages" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_skills_id_idx" ON "payload_locked_documents_rels" USING btree ("skills_id");
  CREATE INDEX "payload_locked_documents_rels_experiences_id_idx" ON "payload_locked_documents_rels" USING btree ("experiences_id");
  CREATE INDEX "payload_locked_documents_rels_education_id_idx" ON "payload_locked_documents_rels" USING btree ("education_id");
  CREATE INDEX "payload_locked_documents_rels_certificates_id_idx" ON "payload_locked_documents_rels" USING btree ("certificates_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_contact_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_messages_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "homepage_settings_blocks_hero_order_idx" ON "homepage_settings_blocks_hero" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_hero_parent_id_idx" ON "homepage_settings_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_hero_path_idx" ON "homepage_settings_blocks_hero" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_about_order_idx" ON "homepage_settings_blocks_about" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_about_parent_id_idx" ON "homepage_settings_blocks_about" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_about_path_idx" ON "homepage_settings_blocks_about" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_projects_order_idx" ON "homepage_settings_blocks_projects" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_projects_parent_id_idx" ON "homepage_settings_blocks_projects" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_projects_path_idx" ON "homepage_settings_blocks_projects" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_skills_order_idx" ON "homepage_settings_blocks_skills" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_skills_parent_id_idx" ON "homepage_settings_blocks_skills" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_skills_path_idx" ON "homepage_settings_blocks_skills" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_experience_order_idx" ON "homepage_settings_blocks_experience" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_experience_parent_id_idx" ON "homepage_settings_blocks_experience" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_experience_path_idx" ON "homepage_settings_blocks_experience" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_education_order_idx" ON "homepage_settings_blocks_education" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_education_parent_id_idx" ON "homepage_settings_blocks_education" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_education_path_idx" ON "homepage_settings_blocks_education" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_certificates_order_idx" ON "homepage_settings_blocks_certificates" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_certificates_parent_id_idx" ON "homepage_settings_blocks_certificates" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_certificates_path_idx" ON "homepage_settings_blocks_certificates" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_features_items_order_idx" ON "homepage_settings_blocks_features_items" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_features_items_parent_id_idx" ON "homepage_settings_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_features_items_lottie_idx" ON "homepage_settings_blocks_features_items" USING btree ("lottie_id");
  CREATE INDEX "homepage_settings_blocks_features_order_idx" ON "homepage_settings_blocks_features" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_features_parent_id_idx" ON "homepage_settings_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_features_path_idx" ON "homepage_settings_blocks_features" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_articles_order_idx" ON "homepage_settings_blocks_articles" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_articles_parent_id_idx" ON "homepage_settings_blocks_articles" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_articles_path_idx" ON "homepage_settings_blocks_articles" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_contact_order_idx" ON "homepage_settings_blocks_contact" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_contact_parent_id_idx" ON "homepage_settings_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_contact_path_idx" ON "homepage_settings_blocks_contact" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_text_order_idx" ON "homepage_settings_blocks_text" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_text_parent_id_idx" ON "homepage_settings_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_text_path_idx" ON "homepage_settings_blocks_text" USING btree ("_path");
  CREATE INDEX "homepage_settings_blocks_cta_order_idx" ON "homepage_settings_blocks_cta" USING btree ("_order");
  CREATE INDEX "homepage_settings_blocks_cta_parent_id_idx" ON "homepage_settings_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_blocks_cta_path_idx" ON "homepage_settings_blocks_cta" USING btree ("_path");
  CREATE INDEX "about_profile_highlights_order_idx" ON "about_profile_highlights" USING btree ("_order");
  CREATE INDEX "about_profile_highlights_parent_id_idx" ON "about_profile_highlights" USING btree ("_parent_id");
  CREATE INDEX "about_profile_portrait_idx" ON "about_profile" USING btree ("portrait_id");
  CREATE INDEX "navigation_settings_links_order_idx" ON "navigation_settings_links" USING btree ("_order");
  CREATE INDEX "navigation_settings_links_parent_id_idx" ON "navigation_settings_links" USING btree ("_parent_id");
  CREATE INDEX "footer_settings_links_order_idx" ON "footer_settings_links" USING btree ("_order");
  CREATE INDEX "footer_settings_links_parent_id_idx" ON "footer_settings_links" USING btree ("_parent_id");
  CREATE INDEX "social_links_items_order_idx" ON "social_links_items" USING btree ("_order");
  CREATE INDEX "social_links_items_parent_id_idx" ON "social_links_items" USING btree ("_parent_id");
  CREATE INDEX "seo_settings_og_image_idx" ON "seo_settings" USING btree ("og_image_id");`)
  // ==================================================================
  // SECURITY HARDENING (Supabase)
  //
  // 1. RLS diaktifkan pada SELURUH tabel di schema public — termasuk
  //    tabel internal Payload (users dengan password hash/reset token,
  //    contact_messages, payload_migrations, dll). TIDAK ada policy
  //    publik yang dibuat, sehingga tanpa kebijakan tambahan role
  //    anon/authenticated tidak bisa membaca maupun mengubah baris.
  // 2. Seluruh hak akses Data API dicabut dari anon, authenticated,
  //    dan service_role (tabel, sequence, function, dan schema).
  //    Payload terhubung server-side sebagai role postgres (owner
  //    tabel + BYPASSRLS pada Supabase), sehingga operasi CMS tetap
  //    berjalan normal setelah RLS aktif.
  // 3. Default privileges untuk objek baru buatan role postgres
  //    dinetralkan: tabel/sequence/function pada migrasi berikutnya
  //    tidak lagi otomatis diberikan ke role publik (menetralisir
  //    default privileges bawaan Supabase).
  // ==================================================================
  await db.execute(sql`
  DO $$
  DECLARE _tbl text;
  BEGIN
    FOR _tbl IN SELECT tablename FROM pg_tables WHERE schemaname = 'public'
    LOOP
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', _tbl);
    END LOOP;
  END $$;

  REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated, service_role;
  REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated, service_role;
  REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM anon, authenticated, service_role;
  REVOKE ALL ON SCHEMA public FROM anon, authenticated, service_role;
  -- USAGE schema public pada PostgreSQL 15+ diwarisi role PUBLIC; tanpa
  -- REVOKE ini role Data API masih punya USAGE lewat PUBLIC. Payload tidak
  -- terpengaruh (owner schema), hanya akses Data API publik yang dimatikan.
  REVOKE ALL ON SCHEMA public FROM PUBLIC;

  ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated, service_role;
  ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated, service_role;
  ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated, service_role;
  ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM PUBLIC;
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "projects_technologies" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_version_technologies" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "skills" CASCADE;
  DROP TABLE "experiences" CASCADE;
  DROP TABLE "education" CASCADE;
  DROP TABLE "certificates" CASCADE;
  DROP TABLE "articles_tags" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "_articles_v_version_tags" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_about" CASCADE;
  DROP TABLE "pages_blocks_projects" CASCADE;
  DROP TABLE "pages_blocks_skills" CASCADE;
  DROP TABLE "pages_blocks_experience" CASCADE;
  DROP TABLE "pages_blocks_education" CASCADE;
  DROP TABLE "pages_blocks_certificates" CASCADE;
  DROP TABLE "pages_blocks_features_items" CASCADE;
  DROP TABLE "pages_blocks_features" CASCADE;
  DROP TABLE "pages_blocks_articles" CASCADE;
  DROP TABLE "pages_blocks_contact" CASCADE;
  DROP TABLE "pages_blocks_text" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_about" CASCADE;
  DROP TABLE "_pages_v_blocks_projects" CASCADE;
  DROP TABLE "_pages_v_blocks_skills" CASCADE;
  DROP TABLE "_pages_v_blocks_experience" CASCADE;
  DROP TABLE "_pages_v_blocks_education" CASCADE;
  DROP TABLE "_pages_v_blocks_certificates" CASCADE;
  DROP TABLE "_pages_v_blocks_features_items" CASCADE;
  DROP TABLE "_pages_v_blocks_features" CASCADE;
  DROP TABLE "_pages_v_blocks_articles" CASCADE;
  DROP TABLE "_pages_v_blocks_contact" CASCADE;
  DROP TABLE "_pages_v_blocks_text" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "contact_messages" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "homepage_settings_blocks_hero" CASCADE;
  DROP TABLE "homepage_settings_blocks_about" CASCADE;
  DROP TABLE "homepage_settings_blocks_projects" CASCADE;
  DROP TABLE "homepage_settings_blocks_skills" CASCADE;
  DROP TABLE "homepage_settings_blocks_experience" CASCADE;
  DROP TABLE "homepage_settings_blocks_education" CASCADE;
  DROP TABLE "homepage_settings_blocks_certificates" CASCADE;
  DROP TABLE "homepage_settings_blocks_features_items" CASCADE;
  DROP TABLE "homepage_settings_blocks_features" CASCADE;
  DROP TABLE "homepage_settings_blocks_articles" CASCADE;
  DROP TABLE "homepage_settings_blocks_contact" CASCADE;
  DROP TABLE "homepage_settings_blocks_text" CASCADE;
  DROP TABLE "homepage_settings_blocks_cta" CASCADE;
  DROP TABLE "homepage_settings" CASCADE;
  DROP TABLE "about_profile_highlights" CASCADE;
  DROP TABLE "about_profile" CASCADE;
  DROP TABLE "navigation_settings_links" CASCADE;
  DROP TABLE "navigation_settings" CASCADE;
  DROP TABLE "footer_settings_links" CASCADE;
  DROP TABLE "footer_settings" CASCADE;
  DROP TABLE "social_links_items" CASCADE;
  DROP TABLE "social_links" CASCADE;
  DROP TABLE "theme_settings" CASCADE;
  DROP TABLE "seo_settings" CASCADE;
  DROP TABLE "contact_settings" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_social_links_items_platform";
  DROP TYPE "public"."enum_contact_settings_availability_status";`)
}
