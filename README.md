# Rana ERP Management System

Modular, multi-tenant, multi-branch Enterprise Resource Planning (ERP) platform built with **Django 5.2 LTS**, **Django REST Framework**, and **React + Vite + Tailwind CSS**.

## Project Structure

- `backend/` — Modular Django REST API (`config/`, `apps/`, `requirements/`)
- `frontend/` — React + Vite + Tailwind CSS SPA (`src/Components/`, `src/Layouts/`, `src/Pages/`, `src/Services/`, `src/Context/`, `src/Hooks/`, `src/Utils/`, `src/Routes/`)

## Phase 1 Quick Start (Windows PowerShell)

### 1. Backend
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py migrate
python manage.py runserver
```

Verify:
- Health Check: `http://127.0.0.1:8000/api/health/`
- Swagger UI: `http://127.0.0.1:8000/api/docs/`
- ReDoc: `http://127.0.0.1:8000/api/redoc/`
- OpenAPI Schema: `http://127.0.0.1:8000/api/schema/`
- Run tests: `pytest -v`

### 2. Frontend
```powershell
cd frontend
npm run dev
```

Verify:
- App URL: `http://localhost:5173`
- Lint: `npm run lint`
- Production build: `npm run build`
