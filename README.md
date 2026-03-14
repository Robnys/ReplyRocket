# ReplyRocket — Emails fríos con IA

SaaS para generar emails fríos que generan respuestas. Cero inversión inicial.

## Oferta gancho
**10 emails fríos GRATIS** — Sin tarjeta, sin registro obligatorio.

## Inicio rápido

### 1. API de IA gratis (Groq)
1. Ve a [console.groq.com](https://console.groq.com)
2. Crea cuenta (gratis)
3. Genera una API Key
4. Copia la clave

### 2. Probar en local
```bash
# En la carpeta del proyecto
set GROQ_API_KEY=tu_clave_aqui
node server.js
```
Abre http://localhost:3000

### 3. Desplegar en Vercel (producción, gratis)
1. Sube el proyecto a GitHub
2. Conecta en [vercel.com](https://vercel.com)
3. Añade la variable: `GROQ_API_KEY` = tu clave
4. Deploy

### 4. Supabase (opcional, para login)
- Usa tu proyecto existente o crea uno en [supabase.com](https://supabase.com)
- En `login.html`, sustituye `TU_SUPABASE_ANON_KEY` por tu clave anon (Settings → API)
- Si quieres guardar historial/uso por usuario, crea tablas en Supabase

## Estructura
- `index.html` / `index-en.html` — Landing (ES/EN) + waitlist + ROI + FAQ
- `app.html` / `app-en.html` — Generador de emails (ES/EN)
- `pricing.html` / `pricing-en.html` — Planes (ES/EN)
- `config.js` — Formspree IDs (waitlist + feedback)
- `api/generate.js` — API serverless (Vercel)
- `server.js` — Servidor local

## Planes de precio
| Plan     | Precio | Emails/mes | Qué ganas |
|----------|--------|------------|------------|
| Gratis   | 0€     | 10         | Probar la IA |
| Pro      | 29€    | 500        | Cerrar más reuniones, historial, plantillas |
| Scale    | 79€    | 2.000      | Equipo 5 usuarios, API para CRM |
| Empresa  | 199€   | Ilimitado  | API completa, equipo ilimitado, gerente dedicado |

## Siguiente paso: monetizar
1. Añadir Stripe para cobros
2. Vincular límites a planes (Supabase)
3. Marketing: Product Hunt, Twitter, SEO "generar emails fríos"
