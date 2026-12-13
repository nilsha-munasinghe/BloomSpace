-- Persist customer order requests without collecting payment in the app.
CREATE TABLE IF NOT EXISTS bloomspace_orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_number VARCHAR(32) NOT NULL UNIQUE,
  user_id TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  contact_phone VARCHAR(40) NOT NULL,
  customer_note TEXT NOT NULL DEFAULT '',
  payment_preference VARCHAR(40) NOT NULL,
  delivery_method VARCHAR(40) NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'Request received',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS bloomspace_orders_user_created_idx
  ON bloomspace_orders (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS bloomspace_order_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES bloomspace_orders(id) ON DELETE CASCADE,
  flower_id VARCHAR(80) NOT NULL,
  flower_name VARCHAR(160) NOT NULL,
  scientific_name VARCHAR(160) NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 99)
);

CREATE INDEX IF NOT EXISTS bloomspace_order_items_order_idx
  ON bloomspace_order_items (order_id);
