
# Sistema de Seguimiento de OT — Starter (Next.js + Supabase)

Este starter contiene:
- Autenticación por email/contraseña con Supabase
- Páginas protegidas con `AuthGate`
- Dashboard, Órdenes, Modal de historial y formulario Nueva OT
- TailwindCSS

## Requisitos
1) Node 18+
2) Cuenta y proyecto en Supabase.

## Pasos
```bash
npm install
npm run dev
```
Luego abre `http://localhost:3000/login`

## Configuración
Crea `.env.local` en la raíz con:
```
NEXT_PUBLIC_SUPABASE_URL=TU_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_ANON
```
Asegúrate de tener las tablas/funciones/políticas SQL creadas en Supabase (ver el documento que te dejó ChatGPT en el canvas).

## Usuarios de prueba
Crea usuarios en Supabase (Authentication → Users) y vincúlalos con sus roles en la tabla `perfil`.

## Estructura
- `app/login/page.tsx` — formulario de login + botones demo
- `app/page.tsx` — dashboard (protegido)
- `app/ordenes/page.tsx` — listado de OTs (protegido)
- `app/ordenes/nueva/page.tsx` — crear OT (protegido)
- `components/AuthGate.tsx` — protección de rutas
- `components/NavBar.tsx` — barra superior con logout
- `components/OTTable.tsx` — tabla con filtros
- `components/OTModal.tsx` — modal de historial
- `lib/supabase.ts` — cliente Supabase

## Notas
- Este proyecto es educativo y minimalista.
- Personaliza estilos y mejora manejo de errores según tus necesidades.
