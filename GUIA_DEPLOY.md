# 🚀 Cómo poner ReplyRocket online (gratis)

Tu plan: 2 años haciendo que la gente lo conozca. Aquí cómo lanzarlo.

---

## Paso 1: Subir a GitHub

1. Ve a **github.com** y crea cuenta (si no tienes).
2. Clic en **"New repository"** (Repositorio nuevo).
3. Nombre: `replyrocket`
4. Elige **Public**, luego **Create repository**.
5. Descarga **GitHub Desktop** (github.com/desktop) o usa la web:
   - En la carpeta `Nex Lead`, crea un archivo vacío `.gitignore` con esta línea:
     ```
     .env
     node_modules
     ```
   - En GitHub, en tu repo nuevo: clic **"uploading an existing file"**.
   - Arrastra TODOS los archivos de la carpeta Nex Lead (excepto .env si lo subes).
   - **NO subas el archivo .env** (tiene tu clave de Groq, es secreta).

---

## Paso 2: Desplegar en Vercel

1. Ve a **vercel.com** y crea cuenta (puedes usar "Sign in with GitHub").
2. Clic **"Add New"** → **"Project"**.
3. Importa tu repositorio `replyrocket`.
4. Antes de **Deploy**, ve a **Settings** → **Environment Variables**:
   - Name: `GROQ_API_KEY`
   - Value: pega tu clave de Groq (la que tienes en .env)
   - Clic **Add**.
5. Clic **Deploy**.
6. En 1–2 minutos tendrás una URL tipo: `replyrocket-xxx.vercel.app`.

⚠️ **Importante**: Vercel usa la versión Node.js (api/generate.js). El proyecto está preparado para eso.

---

## Paso 3: Formspree

✅ **Ya configurado** en config.js (waitlist + feedback). Los formularios funcionan.

---

## Paso 4: Compartir

- Comparte tu URL de Vercel por WhatsApp, Instagram, Twitter/X.
- "Genera 10 emails fríos gratis con IA. Pruébalo: [tu-url]"
- Pide feedback: "¿Te ha servido? Déjame un comentario en la web".

---

## Resumen

| Qué | Dónde |
|-----|-------|
| Código | GitHub |
| Web online | Vercel |
| Comentarios de usuarios | Formspree → tu email |

Todo gratis. Sin tarjeta. Listo para crecer hasta que cumplas 18 y puedas monetizar.
