# 🎯 Guía paso a paso: Formspree + SLAM Offer

Tu objetivo: que la gente se sienta **estúpida** si no se apunta. Aquí cómo.

---

## PARTE 1: Crear los formularios en Formspree

### Paso 1 — Entra a Formspree
1. Abre **[formspree.io](https://formspree.io)** en el navegador.
2. Clic en **"Get Started"** o **"Sign Up"**.
3. Regístrate con tu email (o con Google/GitHub si lo prefieres).

---

### Paso 2 — Formulario WAITLIST (el más importante)
1. Una vez dentro, clic en **"+ New Form"**.
2. **Nombre del formulario:** `ReplyRocket Waitlist`
3. **Email de notificación:** tu email (donde recibirás los suscriptores).
4. Clic **"Create Form"**.
5. **Copia el ID** — aparece en la URL: `formspree.io/f/XXXXXXXX`
   - Solo necesitas la parte `XXXXXXXX` (ej: `mzyjnqed`).

---

### Paso 3 — Formulario FEEDBACK
1. Clic otra vez en **"+ New Form"**.
2. **Nombre:** `ReplyRocket Feedback`
3. **Email:** el mismo o uno distinto.
4. Clic **"Create Form"**.
5. **Copia el ID** de este también.

---

### Paso 4 — Conectar con tu proyecto
1. Abre el archivo **config.js** en tu proyecto.
2. Sustituye:
   ```js
   formspreeFeedbackId: 'PEGA_AQUI_EL_ID_DE_FEEDBACK',
   formspreeWaitlistId: 'PEGA_AQUI_EL_ID_DE_WAITLIST'
   ```
3. Guarda el archivo.

---

### Paso 5 — Probar
1. Abre tu web (local o Vercel).
2. En la waitlist, escribe tu email y envía.
3. Revisa tu bandeja: deberías recibir el email en Formspree.
4. Si no llega, revisa spam y que el ID en config.js sea correcto.

---

## PARTE 2: Por qué es un SLAM Offer

Un SLAM offer hace que decir "no" sea irracional. Incluye:

| Elemento | Qué hace |
|----------|----------|
| **Urgencia** | "Solo hasta el 29 Sept" / "Plazas limitadas" |
| **Escasez** | "Solo los primeros 500" |
| **Valor apilado** | Lista todo lo que ganan |
| **Reversión de riesgo** | "Si no te sirve, te devolvemos" |
| **Pérdida por no actuar** | "Mientras tú piensas, tu competencia ya prospecta" |
| **Prueba social** | "X personas ya están en la lista" |

---

## PARTE 3: Campos extra (ya incluidos)

El formulario ya incluye un campo **plan_interes** (Pro, Scale, Empresa). Cuando llegue el email a Formspree, verás:
- El email del usuario
- El plan que le interesa

Así el 29 Sept puedes enviar emails segmentados: a los de Pro el 40% de descuento, a los de Empresa una oferta personalizada, etc.

---

## PARTE 4: Mantener la prueba social

En **index.html** aparece: *"847 en la lista para el 40%"*. 

**Actualiza ese número** cada cierto tiempo (cada 50-100 nuevos emails) para que la prueba social sea creíble. Si tienes 50, pon "50+". Si tienes 1.200, pon "1.200+".

---

## Checklist final

- [ ] Cuenta Formspree creada
- [ ] Formulario Waitlist creado, ID copiado
- [ ] Formulario Feedback creado, ID copiado
- [ ] config.js actualizado con ambos IDs
- [ ] Probado: envías tu email y te llega la notificación
- [ ] Web desplegada en Vercel

Cuando todo funcione, cada email que entre es un potencial cliente el 29 de septiembre de 2027.
