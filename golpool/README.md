# GolPool — MVP

## Levantar en local
1. `npm install`
2. Crea un proyecto en supabase.com (gratis), copia URL y anon key a `.env.local` (usa `.env.local.example` de base)
3. En Supabase SQL Editor, pega y ejecuta `supabase/schema.sql`
4. `npm run dev` → http://localhost:3000

## Desplegar
1. Sube este código a un repo de GitHub
2. Conecta el repo en vercel.com (free tier)
3. Agrega las mismas variables de entorno en Vercel → Settings → Environment Variables
4. Deploy automático en cada push

## Siguiente paso funcional
- Página `/crear` para el formulario de nueva quiniela (inserta en tabla `pools`)
- Página `/[slug]` para que jugadores ingresen pronósticos (tabla `predictions`)
- Cron job o función que calcule `points` al cerrar cada partido
- Integrar Culqi/Mercado Pago para planes Grupo y Empresa
