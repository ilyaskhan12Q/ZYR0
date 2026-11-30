-- Migration: 081_add_blogs_seo_title.sql
-- Description: Persist an optional search title for blog dispatches.

ALTER TABLE public.blogs
  ADD COLUMN IF NOT EXISTS seo_title TEXT;

COMMENT ON COLUMN public.blogs.seo_title IS
  'Optional SEO page title. Falls back to the article title plus ZYR0 Journal when empty.';
