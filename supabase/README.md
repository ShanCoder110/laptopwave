# LaptopWave inventory and orders

Run `schema.sql` in the Supabase SQL Editor, then run `seed.sql` to load the 14 demo listings. Review the listings, PKR prices, stock, and exact-unit condition in Admin before taking live orders. Rerunning the seed preserves existing products.

Use Node.js 22 or newer. Copy the settings from `.env.example` to `.env.local` and set the Supabase URL, anon key, service-role key, and a strong `SHAN_ADMIN_PASSWORD`. Keep the service-role key and the admin password on the server. Set all three Cloudinary variables to enable signed image uploads.

In a local demo with no Supabase configuration, or when either table is missing, that table uses in-memory data. Demo changes and orders reset on process restart. Apply the schema and configure Supabase for durable storage.
