# Frontend – ProAire Academy

## Instalación

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Edita .env.local con tus credenciales de Supabase
npm run dev
```

## Estructura

- `app/page.tsx` → Landing
- `app/login/page.tsx` → Login
- `app/dashboard/page.tsx` → Dashboard del alumno
- `lib/supabase.ts` → Cliente de Supabase
