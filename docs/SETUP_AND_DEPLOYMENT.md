# Nova Technologies & Trading — Setup & Deployment Guide

## 1. Local Development Setup

### Prerequisites
- Python 3.11+
- Node.js 20+ and npm

### Backend (Django)
```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Copy `.env.example` to `.env` in the project root and update values as needed:
```powershell
Copy-Item .env.example .env
```

Run migrations, seed the database, and create an admin user:
```powershell
python manage.py migrate
python manage.py seed_nova_data
python manage.py createsuperuser
python manage.py runserver 8000
```

### Frontend (React + Vite)
From the project root:
```powershell
npm install
npm run dev
```
The Vite dev server runs on `http://localhost:5173` and proxies `/api`, `/media`, `/admin`, `/sitemap.xml`, and `/robots.txt` to `http://127.0.0.1:8000`.

---

## 2. Production Deployment

1. Set `DJANGO_SETTINGS_MODULE=config.settings.prod` and `DJANGO_DEBUG=False`.
2. Generate a strong `DJANGO_SECRET_KEY` (50+ random characters).
3. Configure PostgreSQL via `DATABASE_URL=postgres://user:password@host:5432/dbname`.
4. Set `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS` to your production domain(s).
5. Build the frontend:
   ```bash
   npm run build
   ```
6. Collect Django static files and run migrations:
   ```bash
   python backend/manage.py migrate
   python backend/manage.py collectstatic --noinput
   python backend/manage.py seed_nova_data
   ```
7. Run Gunicorn behind Nginx/Caddy with HTTPS enabled:
   ```bash
   gunicorn config.wsgi:application --chdir backend --bind 0.0.0.0:8000 --workers 3
   ```
8. Ensure `backend/media/private_enquiries/` is NEVER served publicly by Nginx/CDN; attachments are served exclusively via the authenticated Django endpoint `/api/admin/enquiries/<id>/attachments/<attachment_id>/download/`.
