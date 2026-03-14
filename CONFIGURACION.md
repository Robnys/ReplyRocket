# ⚙️ Configuración ReplyRocket

## 1. Formspree (obligatorio para waitlist y feedback)

1. Ve a [formspree.io](https://formspree.io) y crea cuenta.
2. Crea **2 formularios**:
   - **ReplyRocket Feedback** — para comentarios de usuarios en la app
   - **ReplyRocket Waitlist** — para emails de la lista de espera
3. Copia el ID de cada uno (aparece en la URL: `formspree.io/f/XXXXX`).
4. Abre **config.js** y sustituye:
   - `YOUR_FORM_ID` → ID del formulario Feedback
   - `YOUR_WAITLIST_FORM_ID` → ID del formulario Waitlist

## 2. Groq API (para la IA)

1. Ve a [console.groq.com](https://console.groq.com).
2. Crea cuenta y genera una API Key.
3. En local: crea archivo `.env` con `GROQ_API_KEY=tu_clave`.
4. En Vercel: Settings → Environment Variables → añade `GROQ_API_KEY`.

## 3. Deploy

Sigue **GUIA_DEPLOY.md** para subir a GitHub y Vercel.

---

Solo necesitas configurar **config.js** y **GROQ_API_KEY**. El resto funciona por defecto.
