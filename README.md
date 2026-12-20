# Lumina

LED display wall company: public website, panels and Django API.

## Run locally
**Backend** (needs PostgreSQL): `cd backend && python -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt && cp .env.example .env` (edit `DATABASE_URL`), then `python manage.py migrate && python manage.py runserver`.

**Website:** `cd web/public-website && npm install && npm run dev` (proxies `/api` to port 8000).

**Tests:** `python manage.py test` (backend), `npm test` (website).

