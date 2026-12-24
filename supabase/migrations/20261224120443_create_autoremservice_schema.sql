/*
# Create АвтоРемСервіс schema (categories, services, appointments)

1. New Tables
- `categories` — service categories for navigation/filtering.
  - `id` (uuid, pk), `slug` (text, unique), `name` (text), `sort_order` (int), `created_at` (timestamptz)
- `services` — individual services with pricing.
  - `id` (uuid, pk), `category_id` (uuid, fk -> categories ON DELETE SET NULL), `slug` (unique), `title`,
    `short_description`, `full_description`, `base_price` (numeric 10,2), `price_suffix` (text, default 'грн'),
    `is_featured` (bool), `created_at`
- `appointments` — booking leads submitted by visitors.
  - `id` (uuid, pk), `service_id` (uuid, fk -> services ON DELETE SET NULL), `client_name`, `client_phone`,
    `car_model`, `preferred_date` (date), `preferred_time` (time), `comment`, `status` (appointment_status enum),
    `created_at`

2. Enum Types
- `appointment_status`: 'new' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'

3. Security
- RLS ENABLED on all three tables.
- Public (anon + authenticated) can SELECT categories and services — they are public catalog data.
- Public (anon + authenticated) can INSERT appointments only; no read/update/delete for anon.
- Authenticated users get full CRUD on appointments (admin access for future dashboard).
- Grants issued explicitly for the Data API: SELECT on categories/services for anon+authenticated;
  INSERT (allowed columns only) + SELECT on appointments for anon+authenticated; full CRUD + sequence grants
  for authenticated/service_role.

4. Seed Data
- 4 categories and 6 services (Ukrainian automotive service catalog) inserted idempotently, referenced by slug.

Notes:
- Idempotent: safe to re-run on rebuilds.
- No auth UI in the app; anon-key client reads catalog and inserts leads.
*/

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

DO $$ BEGIN
  CREATE TYPE appointment_status AS ENUM ('new', 'confirmed', 'in_progress', 'completed', 'cancelled');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT,
  base_price NUMERIC(10, 2) NOT NULL,
  price_suffix TEXT DEFAULT 'грн',
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service_id UUID REFERENCES services(id) ON DELETE SET NULL,
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  car_model TEXT,
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  comment TEXT,
  status appointment_status DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public categories are viewable by everyone" ON categories;
CREATE POLICY "Public categories are viewable by everyone"
ON categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public services are viewable by everyone" ON services;
CREATE POLICY "Public services are viewable by everyone"
ON services FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public users can insert appointments" ON appointments;
CREATE POLICY "Public users can insert appointments"
ON appointments FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view appointments" ON appointments;
CREATE POLICY "Admins can view appointments"
ON appointments FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "Admins can update appointments" ON appointments;
CREATE POLICY "Admins can update appointments"
ON appointments FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can delete appointments" ON appointments;
CREATE POLICY "Admins can delete appointments"
ON appointments FOR DELETE TO authenticated USING (true);

GRANT SELECT ON categories, services TO anon, authenticated;
GRANT INSERT (service_id, client_name, client_phone, car_model, preferred_date, preferred_time, comment)
  ON appointments TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON appointments TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON categories, services TO service_role;

CREATE INDEX IF NOT EXISTS idx_services_category ON services(category_id);
CREATE INDEX IF NOT EXISTS idx_services_featured ON services(is_featured) WHERE is_featured;
CREATE INDEX IF NOT EXISTS idx_appointments_created ON appointments(created_at DESC);

INSERT INTO categories (slug, name, sort_order) VALUES
('diagnostics', 'Діагностика', 1),
('maintenance', 'Технічне обслуговування', 2),
('chassis', 'Ходова частина та колеса', 3),
('climate', 'Кліматичні системи', 4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO services (category_id, slug, title, short_description, base_price, price_suffix, is_featured) VALUES
((SELECT id FROM categories WHERE slug = 'diagnostics'), 'comp-diag', 'Комп''ютерна діагностика електронних систем', 'Повне зчитування помилок, адаптація блоків керування та аналіз параметрів роботи двигуна.', 450, 'грн', true),
((SELECT id FROM categories WHERE slug = 'diagnostics'), 'chassis-diag', 'Повна діагностика ходової частини', 'Ретельна перевірка підвіски, сайлентблоків, амортизаторів, кульових опор та гальмівної системи.', 350, 'грн', true),
((SELECT id FROM categories WHERE slug = 'chassis'), 'tire-fitting', 'Сезонний шиномонтаж (комплект 4 коліс, R15)', 'Комплексна заміна гуми, якісне 3D-балансування дисків на сучасному німецькому верстаті.', 800, 'грн', false),
((SELECT id FROM categories WHERE slug = 'maintenance'), 'oil-service', 'Заміна мастила та фільтрів двигуна', 'Експрес-відкачування або злив мастила, монтаж масляного, повітряного та паливного фільтрів.', 300, 'грн', true),
((SELECT id FROM categories WHERE slug = 'chassis'), 'wheel-alignment', 'Розвал-сходження (3D)', 'Високоточне комп''ютерне калібрування кутів установки коліс на лазерному стенді останнього покоління.', 600, 'грн', false),
((SELECT id FROM categories WHERE slug = 'climate'), 'ac-refill', 'Заправка та обслуговування автокондиціонерів', 'Вакуумація контуру, повна перевірка на витоки, долив свіжого мастила та заправка фреоном R134a.', 700, 'грн + фреон', false)
ON CONFLICT (slug) DO NOTHING;