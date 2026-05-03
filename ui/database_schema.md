# Hostel Management Platform - Database Schema

## Tables

### 1. Users
- `id` (UUID, Primary Key)
- `email` (String, Unique)
- `password_hash` (String)
- `full_name` (String)
- `phone_number` (String)
- `role` (Enum: 'owner', 'tenant')
- `profile_type` (Enum: 'student', 'professional' - for tenants only)
- `cnic_number` (String, Unique)
- `is_verified` (Boolean, Default: false)
- `created_at` (Timestamp)

### 2. Hostels
- `id` (UUID, Primary Key)
- `owner_id` (UUID, Foreign Key -> Users.id)
- `name` (String)
- `address` (String)
- `city` (String)
- `gender_type` (Enum: 'boys', 'girls', 'co-living')
- `description` (Text)
- `amenities` (JSONB - e.g., ['AC', 'WiFi', 'Laundry', 'Meals'])
- `verification_docs_url` (String)
- `is_approved` (Boolean, Default: false)
- `created_at` (Timestamp)

### 3. Rooms
- `id` (UUID, Primary Key)
- `hostel_id` (UUID, Foreign Key -> Hostels.id)
- `room_number` (String)
- `capacity` (Integer)
- `occupancy` (Integer, Default: 0)
- `price_per_month` (Decimal)
- `is_ac` (Boolean)
- `room_images` (JSONB - Array of URLs)
- `status` (Enum: 'available', 'full', 'maintenance')

### 4. Bookings
- `id` (UUID, Primary Key)
- `tenant_id` (UUID, Foreign Key -> Users.id)
- `room_id` (UUID, Foreign Key -> Rooms.id)
- `check_in_date` (Date)
- `check_out_date` (Date, Nullable)
- `monthly_rent` (Decimal)
- `booking_status` (Enum: 'pending', 'confirmed', 'cancelled', 'completed')
- `payment_status` (Enum: 'unpaid', 'paid')
- `created_at` (Timestamp)
