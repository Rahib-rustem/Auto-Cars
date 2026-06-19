-- AutoBazar.az — Initial Schema
-- Run this against the car_market database after RDS is deployed

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- for fast ILIKE search

-- ── Users ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,       -- Cognito sub (UUID)
  name          VARCHAR(255),
  email         VARCHAR(255) UNIQUE NOT NULL,
  phone         VARCHAR(50),
  avatar_url    TEXT,
  is_dealer     BOOLEAN DEFAULT FALSE,
  trust_score   INTEGER DEFAULT 50 CHECK (trust_score BETWEEN 0 AND 100),
  total_listings INTEGER DEFAULT 0,
  member_since  TIMESTAMPTZ DEFAULT NOW(),
  verified      BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users (email);

-- ── Cars ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cars (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug            VARCHAR(255) UNIQUE NOT NULL,
  title           VARCHAR(500) NOT NULL,
  brand           VARCHAR(100) NOT NULL,
  model           VARCHAR(100) NOT NULL,
  year            SMALLINT NOT NULL CHECK (year BETWEEN 1900 AND 2100),
  price           INTEGER NOT NULL CHECK (price >= 0),
  market_price    INTEGER,
  deal_score      VARCHAR(20) CHECK (deal_score IN ('good', 'normal', 'overpriced')),
  mileage         INTEGER DEFAULT 0 CHECK (mileage >= 0),
  fuel_type       VARCHAR(50) NOT NULL,
  transmission    VARCHAR(50) NOT NULL,
  drive_type      VARCHAR(50) NOT NULL,
  engine_volume   DECIMAL(3,1) NOT NULL,
  horsepower      SMALLINT,
  color           VARCHAR(100),
  condition       VARCHAR(20) DEFAULT 'işlənmiş' CHECK (condition IN ('yeni', 'işlənmiş')),
  description     TEXT,
  city            VARCHAR(100) NOT NULL,
  location        VARCHAR(255),
  features        TEXT[] DEFAULT '{}',
  vin             VARCHAR(17),
  user_id         TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  is_premium      BOOLEAN DEFAULT FALSE,
  is_featured     BOOLEAN DEFAULT FALSE,
  views           INTEGER DEFAULT 0,
  status          VARCHAR(20) DEFAULT 'active'
                    CHECK (status IN ('active', 'sold', 'pending', 'deleted')),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_cars_brand        ON cars (brand);
CREATE INDEX idx_cars_city         ON cars (city);
CREATE INDEX idx_cars_price        ON cars (price);
CREATE INDEX idx_cars_year         ON cars (year);
CREATE INDEX idx_cars_status       ON cars (status);
CREATE INDEX idx_cars_user_id      ON cars (user_id);
CREATE INDEX idx_cars_deal_score   ON cars (deal_score);
CREATE INDEX idx_cars_created_at   ON cars (created_at DESC);
CREATE INDEX idx_cars_title_trgm   ON cars USING gin (title gin_trgm_ops);
CREATE INDEX idx_cars_brand_model  ON cars (brand, model, year); -- for market price lookup

-- ── Car Images ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS car_images (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id      UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  url         TEXT NOT NULL,
  alt         VARCHAR(500),
  is_primary  BOOLEAN DEFAULT FALSE,
  file_key    TEXT,                     -- S3 key for deletion
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_car_images_car_id ON car_images (car_id);

-- Ensure only one primary image per car
CREATE UNIQUE INDEX idx_car_images_primary
  ON car_images (car_id) WHERE is_primary = TRUE;

-- ── Car Videos ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS car_videos (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id      UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  url         TEXT NOT NULL,
  cdn_url     TEXT,
  duration    SMALLINT,                 -- seconds
  file_key    TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_car_videos_car_id ON car_videos (car_id); -- 1 video per car

-- ── Favorites ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS favorites (
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  car_id      UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, car_id)
);

CREATE INDEX idx_favorites_user_id ON favorites (user_id);

-- ── Ratings ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ratings (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rater_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rated_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score       SMALLINT NOT NULL CHECK (score BETWEEN 1 AND 5),
  comment     TEXT,
  car_id      UUID REFERENCES cars(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (rater_id, rated_id, car_id)
);

CREATE INDEX idx_ratings_rated_id ON ratings (rated_id);

-- ── Premium Ads ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS premium_ads (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id      UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tier        VARCHAR(20) NOT NULL CHECK (tier IN ('featured', 'top', 'premium')),
  starts_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ends_at     TIMESTAMPTZ NOT NULL,
  price_paid  INTEGER NOT NULL,
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_premium_ads_car_id  ON premium_ads (car_id);
CREATE INDEX idx_premium_ads_ends_at ON premium_ads (ends_at);

-- ── Trust Score Update Function ───────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_trust_score()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE users
  SET trust_score = LEAST(100, GREATEST(0, (
    SELECT COALESCE(ROUND(AVG(score) * 20), 50)
    FROM ratings
    WHERE rated_id = NEW.rated_id
  )))
  WHERE id = NEW.rated_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_trust_score
  AFTER INSERT OR UPDATE ON ratings
  FOR EACH ROW EXECUTE FUNCTION update_trust_score();

-- ── Updated At Trigger ────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_cars_updated_at
  BEFORE UPDATE ON cars
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
