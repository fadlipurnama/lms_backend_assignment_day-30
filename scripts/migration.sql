-- =============================================================
-- Migration: LMS Backend
-- Jalankan via: node scripts/migrate.js
-- Aman dijalankan ulang (IF NOT EXISTS / CREATE OR REPLACE)
-- =============================================================

-- -------------------------
-- 1. CATEGORIES
-- -------------------------
CREATE TABLE IF NOT EXISTS categories (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT NOT NULL UNIQUE,
  slug        TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories (slug);

-- -------------------------
-- 2. COURSES
-- -------------------------
CREATE TABLE IF NOT EXISTS courses (
  id            BIGSERIAL PRIMARY KEY,
  title         TEXT NOT NULL,
  description   TEXT,
  image         TEXT,
  slug          TEXT NOT NULL UNIQUE,
  price         NUMERIC(10, 2) NOT NULL DEFAULT 0,
  rating        FLOAT8,
  "reviewCount" BIGINT NOT NULL DEFAULT 0,
  featured      BOOLEAN NOT NULL DEFAULT false,
  curriculum    JSONB,
  reviews       JSONB,
  category_id   BIGINT REFERENCES categories (id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_courses_slug        ON courses (slug);
CREATE INDEX IF NOT EXISTS idx_courses_category_id ON courses (category_id);
CREATE INDEX IF NOT EXISTS idx_courses_featured     ON courses (featured);
CREATE INDEX IF NOT EXISTS idx_courses_price        ON courses (price);

-- -------------------------
-- 3. BENEFITS
-- -------------------------
CREATE TABLE IF NOT EXISTS benefits (
  id          BIGSERIAL PRIMARY KEY,
  icon        TEXT NOT NULL,
  title       TEXT NOT NULL,
  description TEXT NOT NULL
);

-- -------------------------
-- 4. PROFILES
-- Linked to Better Auth's "user" table (auth_user_id = user.id TEXT)
-- -------------------------
CREATE TABLE IF NOT EXISTS profiles (
  id           BIGSERIAL PRIMARY KEY,
  auth_user_id TEXT NOT NULL UNIQUE REFERENCES "user" (id) ON DELETE CASCADE,
  full_name    TEXT NOT NULL DEFAULT '',
  avatar_url   TEXT NOT NULL DEFAULT '',
  bio          TEXT,
  job_title    TEXT,
  role         TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_auth_user_id ON profiles (auth_user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role         ON profiles (role);

-- -------------------------
-- 5. WISHLISTS
-- -------------------------
CREATE TABLE IF NOT EXISTS wishlists (
  id           BIGSERIAL PRIMARY KEY,
  auth_user_id TEXT NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
  course_id    BIGINT NOT NULL REFERENCES courses (id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (auth_user_id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_wishlists_user ON wishlists (auth_user_id);

-- -------------------------
-- 6. ORDERS (enrollment simulation)
-- -------------------------
CREATE TABLE IF NOT EXISTS orders (
  id           BIGSERIAL PRIMARY KEY,
  auth_user_id TEXT NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
  course_id    BIGINT NOT NULL REFERENCES courses (id) ON DELETE CASCADE,
  amount_paid  NUMERIC(10, 2) NOT NULL DEFAULT 0,
  status       TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'refunded')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (auth_user_id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON orders (auth_user_id);

-- -------------------------
-- 7. Auto-create profile on user register
--    Better Auth inserts into "user" table; this trigger syncs profiles.
-- -------------------------
CREATE OR REPLACE FUNCTION create_profile_for_user()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO profiles (auth_user_id, full_name, avatar_url)
  VALUES (NEW.id, COALESCE(NEW.name, ''), '')
  ON CONFLICT (auth_user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_create_profile ON "user";
CREATE TRIGGER trg_create_profile
  AFTER INSERT ON "user"
  FOR EACH ROW EXECUTE FUNCTION create_profile_for_user();
