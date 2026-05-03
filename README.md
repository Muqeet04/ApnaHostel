# ApnaHostel — Hostel Marketplace Platform

A full-stack hostel marketplace application with role-based access control, hostel verification engine, location-based search, and analytics dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python 3.10+ / FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy 2.0 |
| Auth | JWT (python-jose) + bcrypt |
| Frontend | React 19 (Vite) |
| Styling | Vanilla CSS (Inter font, Deep Teal design system) |

## Architecture

```
apnahostel/
├── backend/                 # FastAPI backend
│   ├── main.py             # Application entry point
│   ├── config.py           # Environment configuration
│   ├── database.py         # PostgreSQL connection
│   ├── models/             # SQLAlchemy ORM models
│   ├── schemas/            # Pydantic validation schemas
│   ├── routes/             # API route handlers
│   ├── services/           # Business logic layer
│   ├── core/               # Core algorithms (search, analytics)
│   └── uploads/            # Uploaded images directory
├── frontend/               # React (Vite) frontend
│   └── src/
│       ├── api/            # API client with JWT
│       ├── context/        # Auth context provider
│       ├── layouts/        # Tenant & Owner layouts
│       └── pages/          # All application pages
└── ui/                     # UI design mockups (reference)
```

## Prerequisites

- **Python 3.10+** — [Download](https://www.python.org/downloads/)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **PostgreSQL 14+** — [Download](https://www.postgresql.org/download/)

## Setup & Run

### 1. Database Setup

```bash
# Start PostgreSQL and create the database
sudo -u postgres psql

# Inside psql:
CREATE DATABASE apnahostel;
CREATE USER apnahostel_user WITH PASSWORD 'apnahostel_pass';
GRANT ALL PRIVILEGES ON DATABASE apnahostel TO apnahostel_user;
\q
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate   # Linux/macOS
# venv\Scripts\activate    # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your database credentials:
# DATABASE_URL=postgresql://apnahostel_user:apnahostel_pass@localhost:5432/apnahostel
# SECRET_KEY=your-secret-key-here

# Run the backend server
uvicorn main:app --reload --port 8000
```

The backend will be available at **http://localhost:8000**
API documentation at **http://localhost:8000/docs**

### 3. Frontend Setup

```bash
# Open a new terminal
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will be available at **http://localhost:5173**

## Environment Variables

Create a `.env` file in the `backend/` directory:

```env
SECRET_KEY=your-super-secret-key-change-this
DATABASE_URL=postgresql://apnahostel_user:apnahostel_pass@localhost:5432/apnahostel
```

## API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | JWT | Get current user |

### Hostels
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/hostels` | Owner | Create hostel |
| GET | `/api/hostels` | JWT | List hostels |
| GET | `/api/hostels/{id}` | — | Get hostel details |
| PATCH | `/api/hostels/{id}` | Owner | Update hostel |
| PATCH | `/api/hostels/{id}/status` | Admin/Owner | Change verification status |

### Rooms
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/rooms` | Owner | Create room (hostel must be verified) |
| GET | `/api/rooms/{id}` | — | Get room details |
| GET | `/api/rooms/hostel/{id}` | — | List rooms for hostel |
| POST | `/api/rooms/{id}/images` | Owner | Upload multiple images |

### Search
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/search` | — | Search rooms with filters |

Query parameters: `city`, `lat`, `lon`, `radius`, `price_min`, `price_max`, `gender_type`, `is_ac`, `sort_by`

### Bookings
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/bookings` | Tenant | Create booking |
| GET | `/api/bookings` | JWT | List bookings |
| PATCH | `/api/bookings/{id}/cancel` | JWT | Cancel booking |
| PATCH | `/api/bookings/{id}/confirm` | Owner/Admin | Confirm booking |

### Verification
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/verification` | Owner | Create verification request |
| POST | `/api/verification/{id}/upload-cnic` | Owner | Upload CNIC image |
| POST | `/api/verification/{id}/upload-proof` | Owner | Upload ownership proof |
| POST | `/api/verification/{id}/upload-images` | Owner | Upload room images (multi-file) |

### Analytics
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/analytics/revenue` | Owner | Monthly revenue & occupancy |

## Data Model

```
┌─────────┐     ┌──────────┐     ┌─────────┐     ┌──────────┐
│  Users  │────▶│  Hostels │────▶│  Rooms  │◀────│ Bookings │
│         │     │          │     │         │     │          │
│ id      │     │ id       │     │ id      │     │ id       │
│ email   │     │ owner_id │     │ hostel_id│    │ tenant_id│
│ role    │     │ city     │     │ price   │     │ room_id  │
│ profile │     │ status   │     │ capacity│     │ rent     │
│ is_ver  │     │ lat/lon  │     │ images  │     │ status   │
└─────────┘     └──────────┘     └─────────┘     └──────────┘
                      │
                      ▼
              ┌──────────────┐
              │ Verification │
              │  Requests    │
              │              │
              │ cnic_image   │
              │ proof_url    │
              │ room_images  │
              │ status       │
              └──────────────┘
```

## Roles & Permissions

| Feature | Tenant | Owner | Admin |
|---------|--------|-------|-------|
| Search rooms | ✓ | ✓ | ✓ |
| Book rooms | ✓ | — | — |
| Create hostels | — | ✓ | ✓ |
| Manage rooms | — | ✓ | ✓ |
| View analytics | — | ✓ | ✓ |
| Verify hostels | — | — | ✓ |

## Verification Flow

```
Owner creates hostel → Status: PENDING
    │
    ▼
Owner submits verification request
(CNIC + Ownership Proof + Room Images)
    │
    ▼
Admin reviews → Status: VERIFIED or REJECTED
    │
    ▼
If VERIFIED → Owner can add rooms (publicly listed)
If REJECTED → Owner can resubmit (status resets to PENDING)
```

## Frontend Pages

| Page | Route | Role | Theme |
|------|-------|------|-------|
| Login | `/login` | — | Light |
| Register | `/register` | — | Light |
| Search Landing | `/search` | Tenant | Light |
| Search Results | `/search/results` | Tenant | Light |
| Room Details | `/room/:id` | Tenant | Light |
| My Bookings | `/bookings` | Tenant | Dark |
| Student Profile | `/profile` | Tenant (Student) | Light |
| Professional Profile | `/profile` | Tenant (Professional) | Dark |
| Owner Dashboard | `/owner` | Owner | Light |
| Properties/Verification | `/owner/properties` | Owner | Light |
| Rooms Management | `/owner/rooms` | Owner | Light |
| Applications | `/owner/applications` | Owner | Dark |
| Maintenance | `/owner/maintenance` | Owner | Light |
| Reports | `/owner/reports` | Owner | Dark |

## Production Build

```bash
# Backend
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000

# Frontend
cd frontend
npm run build
# Serve the dist/ folder with nginx or any static server
```

## Testing

```bash
# Backend — run from backend/
pip install pytest httpx
pytest

# Frontend — build check
cd frontend
npm run build
```
