-- BloomSpace flower catalogue managed by admins.
CREATE TABLE IF NOT EXISTS bloomspace_flowers (
  id VARCHAR(80) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  subtitle VARCHAR(180) NOT NULL DEFAULT '',
  category VARCHAR(30) NOT NULL CHECK (category IN ('Indoor', 'Outdoor', 'Tropical')),
  scientific_name VARCHAR(160) NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  sunlight VARCHAR(500) NOT NULL DEFAULT '',
  watering TEXT NOT NULL DEFAULT '',
  care TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS bloomspace_flowers_active_name_idx
  ON bloomspace_flowers (is_active, name);

-- Seed the eight flowers already shown in the mobile app.
INSERT INTO bloomspace_flowers
  (id, name, subtitle, category, scientific_name, description, sunlight, watering, care, image_url)
VALUES
  ('rose', 'Garden Rose', 'Romantic • Full sun', 'Outdoor', 'Rosa',
   'Roses are popular ornamental flowers known for their layered petals and fragrance, and they are available in many colours and varieties.',
   'At least 6 hours of direct sunlight',
   'Water deeply when the top soil begins to feel dry. Avoid keeping the roots waterlogged.',
   'Prune faded flowers and provide good air circulation to help keep the plant healthy.',
   'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=900'),
  ('orchid', 'Phalaenopsis Orchid', 'Elegant • Indirect light', 'Indoor', 'Phalaenopsis',
   'Phalaenopsis orchids are graceful flowering plants often grown indoors. Their blooms can last for several weeks with suitable care.',
   'Bright, indirect light',
   'Water when the potting medium is nearly dry. Let excess water drain away.',
   'Use a well-draining orchid mix and avoid leaving water in the crown of the leaves.',
   'https://images.unsplash.com/photo-1566907225472-514a3c9e7c9b?w=900'),
  ('sunflower', 'Sunflower', 'Cheerful • Full sun', 'Outdoor', 'Helianthus annuus',
   'Sunflowers are cheerful annual plants that produce large flower heads and are loved by pollinators.',
   'Full sun, around 6–8 hours daily',
   'Water regularly while young and during dry periods. Water the soil rather than the leaves.',
   'Grow in fertile, well-draining soil and support tall varieties when needed.',
   'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900'),
  ('lily', 'Pink Lily', 'Graceful • Bright light', 'Indoor', 'Lilium',
   'Lilies are elegant flowering plants with striking blooms, and many varieties grow well in bright locations with good drainage.',
   'Bright light, with requirements varying by variety',
   'Keep soil lightly moist during active growth, without allowing it to become waterlogged.',
   'Remove faded flowers and keep the foliage until it naturally yellows.',
   'https://images.unsplash.com/photo-1520763185298-1b434c9196c0?w=900'),
  ('hibiscus', 'Tropical Hibiscus', 'Vibrant • Full sun', 'Tropical', 'Hibiscus rosa-sinensis',
   'Tropical hibiscus is a flowering shrub with large, colourful blooms that bring a bright look to warm-climate gardens.',
   'At least 6 hours of direct sunlight',
   'Water thoroughly when the surface of the soil starts to dry. Increase attention during hot, dry weather.',
   'Use well-draining soil and prune lightly to encourage a bushy shape.',
   'https://images.unsplash.com/photo-1597055181300-e3633a917d4f?w=900'),
  ('jasmine', 'Jasmine', 'Fragrant • Bright light', 'Tropical', 'Jasminum',
   'Jasmine is loved for its delicate flowers and sweet fragrance. Different jasmine species grow as shrubs or climbers.',
   'Bright light, and many varieties enjoy some direct sun',
   'Water when the upper layer of soil begins to dry, adjusting for the season.',
   'Provide support for climbing varieties and trim after flowering when appropriate.',
   'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=900'),
  ('marigold', 'Marigold', 'Easy to grow • Sunny spots', 'Outdoor', 'Tagetes',
   'Marigolds are cheerful, easy-to-grow annual flowers that add warm shades of yellow and orange to garden beds and pots.',
   'Full sun',
   'Water at the base when the soil begins to dry, and avoid constantly soggy soil.',
   'Remove spent blooms regularly to encourage more flowers.',
   'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=900'),
  ('anthurium', 'Anthurium', 'Tropical • Indirect light', 'Indoor', 'Anthurium andraeanum',
   'Anthuriums are tropical houseplants known for glossy leaves and long-lasting, heart-shaped colourful spathes.',
   'Bright, indirect light',
   'Water when the top few centimetres of potting mix feel dry.',
   'Keep in a warm, humid spot and use a loose, well-draining potting mix.',
   'https://images.unsplash.com/photo-1597055181300-e3633a917d4f?w=900')
ON CONFLICT (id) DO NOTHING;
