-- Store custom bouquet, celebration, event and hotel floral service requests.
CREATE TABLE IF NOT EXISTS bloomspace_service_bookings (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_number VARCHAR(40) NOT NULL UNIQUE,
  user_id TEXT NOT NULL,
  service_type VARCHAR(40) NOT NULL CHECK (service_type IN (
    'Custom bouquet', 'Birthday', 'Graduation', 'Wedding', 'Wreath', 'Flower package', 'Party backdrop', 'Hotel flowers', 'Other event'
  )),
  event_date DATE NOT NULL,
  venue TEXT NOT NULL,
  contact_phone VARCHAR(40) NOT NULL,
  guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count BETWEEN 1 AND 10000),
  colour_theme VARCHAR(120) NOT NULL DEFAULT '',
  customer_note TEXT NOT NULL DEFAULT '',
  status VARCHAR(40) NOT NULL DEFAULT 'Request received' CHECK (status IN (
    'Request received', 'Contacting customer', 'Quote sent', 'Confirmed', 'Preparing', 'Completed', 'Cancelled'
  )),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS bloomspace_service_bookings_user_created_idx
  ON bloomspace_service_bookings (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS bloomspace_service_bookings_status_created_idx
  ON bloomspace_service_bookings (status, created_at DESC);
