/*
  Portfolio enhancements tables:
  - project_case_studies
  - project_views
  - testimonials
  - now_updates
  - writing_posts
  - changelog_entries
  - faqs
*/

CREATE TABLE IF NOT EXISTS project_case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  problem text NOT NULL,
  constraints text[] DEFAULT '{}',
  architecture text[] DEFAULT '{}',
  tradeoffs text[] DEFAULT '{}',
  outcomes text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(project_id)
);

CREATE TABLE IF NOT EXISTS project_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  viewer_fingerprint text,
  viewed_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  company text NOT NULL,
  quote text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS now_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  status text NOT NULL CHECK (status IN ('in-progress', 'shipping', 'learning')),
  detail text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS writing_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  summary text NOT NULL,
  content text NOT NULL,
  tags text[] DEFAULT '{}',
  published_at date NOT NULL DEFAULT current_date,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS changelog_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL DEFAULT current_date,
  title text NOT NULL,
  details text NOT NULL,
  type text NOT NULL CHECK (type IN ('feature', 'improvement', 'fix')),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE project_case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE now_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE writing_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE changelog_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view case studies"
  ON project_case_studies FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can mutate case studies"
  ON project_case_studies FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()));

CREATE POLICY "Anyone can insert project views"
  ON project_views FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can view project views"
  ON project_views FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can mutate testimonials"
  ON testimonials FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()));

CREATE POLICY "Anyone can view now updates"
  ON now_updates FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can mutate now updates"
  ON now_updates FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()));

CREATE POLICY "Anyone can view writing posts"
  ON writing_posts FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can mutate writing posts"
  ON writing_posts FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()));

CREATE POLICY "Anyone can view changelog entries"
  ON changelog_entries FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can mutate changelog entries"
  ON changelog_entries FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()));

CREATE POLICY "Anyone can view faqs"
  ON faqs FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can mutate faqs"
  ON faqs FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()));

CREATE INDEX IF NOT EXISTS idx_project_views_project_id ON project_views(project_id);
CREATE INDEX IF NOT EXISTS idx_project_views_viewed_at ON project_views(viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_writing_posts_published_at ON writing_posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_now_updates_display_order ON now_updates(display_order);
CREATE INDEX IF NOT EXISTS idx_testimonials_display_order ON testimonials(display_order);
CREATE INDEX IF NOT EXISTS idx_faqs_display_order ON faqs(display_order);
