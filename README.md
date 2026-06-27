# Perfume Store

A full-stack web catalog for browsing and managing perfumes.  
Stack: **React** (port 3000) · **Node.js/Express** (port 5000) · **PostgreSQL**

---

## Project Structure

```
KII PROEKT/
├── database/
│   └── init.sql        # Schema + seed data
├── backend/
│   ├── src/
│   │   ├── index.js    # Express entry point
│   │   ├── db.js       # pg Pool connection
│   │   └── routes/
│   │       └── perfumes.js
│   ├── .env            # DB credentials (not committed)
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── App.js
    │   ├── api.js
    │   └── components/
    └── package.json
```

---

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

---

## 1. Database Setup

```bash
# Connect to PostgreSQL and create the database
psql -U postgres -c "CREATE DATABASE perfume_store;"

# Run the schema + seed script
psql -U postgres -d perfume_store -f database/init.sql
```

---

## 2. Backend

```bash
cd backend

# Install dependencies
npm install

# Configure environment — edit values to match your PostgreSQL setup
# The file already exists at backend/.env:
#   DB_HOST=localhost
#   DB_PORT=5432
#   DB_USER=postgres
#   DB_PASSWORD=postgres
#   DB_NAME=perfume_store
#   PORT=5000

# Start the server
npm start          # production
npm run dev        # development (auto-reload via nodemon)
```

The API will be available at `http://localhost:5000`.

### API Endpoints

| Method | Path                    | Description         |
|--------|-------------------------|---------------------|
| GET    | `/api/perfumes`         | List all perfumes   |
| POST   | `/api/perfumes`         | Add a perfume       |
| PUT    | `/api/perfumes/:id`     | Update a perfume    |
| DELETE | `/api/perfumes/:id`     | Delete a perfume    |
| GET    | `/health`               | Health check        |

#### Perfume body (POST / PUT)

```json
{
  "name":        "Sauvage",
  "brand":       "Dior",
  "price":       145.00,
  "category":    "Men",
  "description": "Optional notes…",
  "image_url":   "https://…"
}
```

---

## 3. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server (proxies /api/* to localhost:5000)
npm start
```

Open `http://localhost:3000` in your browser.

> **Note:** Start the backend before the frontend so API calls succeed.

---

## Features

- View all perfumes in a responsive card grid
- Filter by category (Men / Women / Unisex) and search by name or brand
- Add, edit, and delete perfumes via modal dialogs
- Delete confirmation prompt to prevent accidental removal
