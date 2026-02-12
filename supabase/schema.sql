-- =============================================================
-- Portfolio Supabase Schema
-- Run this in the Supabase SQL Editor to create all tables
-- =============================================================

-- 1. Project Categories
CREATE TABLE IF NOT EXISTS project_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

-- 2. Projects
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL REFERENCES project_categories(id) ON DELETE CASCADE,
  images TEXT[] NOT NULL DEFAULT '{}',
  technologies TEXT[] NOT NULL DEFAULT '{}',
  live_url TEXT,
  github_url TEXT,
  orientation TEXT NOT NULL DEFAULT 'landscape' CHECK (orientation IN ('portrait','landscape','square')),
  year TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('completed','in-progress','concept')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured) WHERE featured = TRUE;

-- 3. Blog Posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL,
  read_time TEXT NOT NULL DEFAULT '',
  tags TEXT[] NOT NULL DEFAULT '{}',
  cover_image TEXT,
  author TEXT NOT NULL DEFAULT 'David Quaye',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Skills
CREATE TABLE IF NOT EXISTS skills (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  level INT NOT NULL DEFAULT 0 CHECK (level >= 0 AND level <= 100),
  category TEXT NOT NULL CHECK (category IN ('design','software','technical','gamedev')),
  sort_order INT NOT NULL DEFAULT 0
);

-- 5. Services
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

-- 6. Navigation Items
CREATE TABLE IF NOT EXISTS navigation_items (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  icon TEXT NOT NULL,
  path TEXT NOT NULL,
  tooltip TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

-- 7. Contact Info (key-value store)
CREATE TABLE IF NOT EXISTS contact_info (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- 8. Contact Form Submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Experience
CREATE TABLE IF NOT EXISTS experience (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT '',
  duration TEXT NOT NULL,
  responsibilities TEXT[] NOT NULL DEFAULT '{}',
  type TEXT NOT NULL DEFAULT 'work',
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INT NOT NULL DEFAULT 0
);

-- 10. Education
CREATE TABLE IF NOT EXISTS education (
  id SERIAL PRIMARY KEY,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  duration TEXT NOT NULL,
  grade TEXT,
  status TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

-- 11. Certifications
CREATE TABLE IF NOT EXISTS certifications (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  issuer TEXT NOT NULL,
  year TEXT NOT NULL,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

-- 12. Resume Config (key-value for summary, contact header, etc.)
CREATE TABLE IF NOT EXISTS resume_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);


-- =============================================================
-- Row-Level Security (RLS)
-- Public read, authenticated write
-- =============================================================

ALTER TABLE project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects            ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts          ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills              ENABLE ROW LEVEL SECURITY;
ALTER TABLE services            ENABLE ROW LEVEL SECURITY;
ALTER TABLE navigation_items    ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info        ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience          ENABLE ROW LEVEL SECURITY;
ALTER TABLE education           ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications      ENABLE ROW LEVEL SECURITY;
ALTER TABLE resume_config       ENABLE ROW LEVEL SECURITY;

-- Public read for all content tables
CREATE POLICY "Public read" ON project_categories FOR SELECT USING (true);
CREATE POLICY "Public read" ON projects            FOR SELECT USING (true);
CREATE POLICY "Public read" ON blog_posts          FOR SELECT USING (true);
CREATE POLICY "Public read" ON skills              FOR SELECT USING (true);
CREATE POLICY "Public read" ON services            FOR SELECT USING (true);
CREATE POLICY "Public read" ON navigation_items    FOR SELECT USING (true);
CREATE POLICY "Public read" ON contact_info        FOR SELECT USING (true);
CREATE POLICY "Public read" ON experience          FOR SELECT USING (true);
CREATE POLICY "Public read" ON education           FOR SELECT USING (true);
CREATE POLICY "Public read" ON certifications      FOR SELECT USING (true);
CREATE POLICY "Public read" ON resume_config       FOR SELECT USING (true);

-- Anyone can submit the contact form
CREATE POLICY "Public insert" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Only authenticated users (admin) can modify content
CREATE POLICY "Auth write" ON project_categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON projects            FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON blog_posts          FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON skills              FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON services            FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON navigation_items    FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON contact_info        FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON contact_submissions FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON experience          FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON education           FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON certifications      FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write" ON resume_config       FOR ALL USING (auth.role() = 'authenticated');
