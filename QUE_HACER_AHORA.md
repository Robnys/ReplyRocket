# Qué hacer ahora — Pasos exactos

## 1. Probar en local (2 min)

```bash
cd "c:\Users\u_38015281\Desktop\Nex Lead"
node server.js
```

Abre http://localhost:3000

- Genera 10 emails gratis. Si funciona, la IA está bien.
- Envía tu email en la waitlist. Revisa tu bandeja: debe llegar a Formspree.
- Deja un comentario en el feedback (después de generar). Debe llegar a Formspree.

Si todo funciona, sigue.

---

## 2. Subir a GitHub (5 min)

1. Ve a **github.com** → **New repository**
2. Nombre: `replyrocket`
3. Public → Create
4. **Upload files** → Arrastra todos los archivos de la carpeta Nex Lead
5. **No subas** el archivo `.env` (tiene tu clave secreta)
6. Commit

---

## 3. Desplegar en Vercel (5 min)

1. Ve a **vercel.com** → Sign in with GitHub
2. **Add New** → **Project** → Importa `replyrocket`
3. **Settings** → **Environment Variables**:
   - Name: `GROQ_API_KEY`
   - Value: la clave que tienes en tu archivo `.env`
   - Add
4. **Deploy**
5. Espera 1–2 min. Te dará una URL tipo `replyrocket-xxx.vercel.app`

---

## 4. Probar la web deployada

- Abre tu URL de Vercel
- Genera emails → debe funcionar
- Envía tu email en la waitlist → debe llegar a Formspree
- Revisa que la versión inglés funcione: `tu-url.vercel.app/index-en.html`

---

## 5. Compartir

- Comparte la URL por WhatsApp, Instagram, Twitter
- Frase: *"10 emails fríos con IA gratis. Sin tarjeta. Pruébalo: [tu-url]"*
- Para USA/UK: comparte `tu-url.vercel.app/index-en.html`

---

## Resumen

| Paso | Acción |
|------|--------|
| 1 | `node server.js` → probar local |
| 2 | Subir a GitHub (sin .env) |
| 3 | Vercel → deploy + GROQ_API_KEY |
| 4 | Probar la URL de Vercel |
| 5 | Compartir |

Cuando tengas más suscriptores en la waitlist, actualiza el número "847" en index.html e index-en.html.
