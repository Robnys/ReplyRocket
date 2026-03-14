# 💳 Integrar Stripe cuando cumplas 18 (29 Sept 2027)

Este archivo es tu guía para el día que puedas cobrar legalmente.

---

## Antes del 29 de septiembre

1. **Crea cuenta en stripe.com** — Puedes registrarte antes de los 18, pero no podrás activar cobros hasta verificar tu identidad.
2. **Prepara tu banco** — Necesitarás una cuenta bancaria a tu nombre para recibir los pagos.
3. **Lee la documentación** — [stripe.com/docs](https://stripe.com/docs) → Checkout, Subscriptions.

---

## El 29 de septiembre (o el primer día que puedas)

1. **Verifica tu identidad en Stripe** — DNI, dirección, datos bancarios.
2. **Obtén tus API keys** — Dashboard → Developers → API keys.
3. **Crea productos en Stripe**:
   - Pro → 29€/mes (recurring)
   - Scale → 79€/mes (recurring)
   - Empresa → 199€/mes (recurring)
   - Opcional: precios anuales (2 meses gratis)

---

## Integración técnica (resumen)

```html
<!-- En pricing.html, sustituir los enlaces de "Lista de espera" por: -->
<a href="https://checkout.stripe.com/..." class="btn-plan">Suscribirse a Pro</a>
```

O mejor: usa Stripe Checkout con tu backend. Opciones:
- **Stripe Checkout** (más fácil): creas una sesión de checkout desde tu API, rediriges al usuario.
- **Stripe Payments** (más control): integras el formulario en tu web.

Para Vercel + Node.js, puedes crear una API route:
- `api/create-checkout.js` → crea sesión de Stripe, devuelve URL
- El frontend redirige a esa URL

---

## Variables de entorno

```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Nunca expongas la secret key en el frontend.

---

## Después de integrar

1. **Envía el email** a toda tu waitlist: "ReplyRocket ya acepta pagos. Oferta de lanzamiento: X% descuento."
2. **Actualiza pricing.html** — Quita "Lista de espera", pon "Suscribirse" con enlaces reales.
3. **Conecta Supabase** — Para guardar qué usuario tiene qué plan y aplicar límites (10/500/2.000/ilimitado).

---

*Cuando tengas 18, vuelve a este archivo y empieza por el paso 1.*
