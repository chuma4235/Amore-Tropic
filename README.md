# AMORA

AMORA es una plataforma de citas para mayores de 18 años del Trópico de Cochabamba.

## Desarrollo local

```bash
npm install
npm run dev
```

El frontend usa Vite, React y TypeScript. Convex es el backend central.

La pantalla de inicio permite entrar a una demostración con perfiles ficticios. Las interacciones de la demo son locales y no se guardan ni usan datos reales.

## Configuración y despliegue de Convex

1. En una terminal local ejecuta `npx convex dev` y autentícate con la cuenta propietaria del despliegue `stoic-mandrill-63`.
2. Selecciona el proyecto existente y el despliegue de desarrollo. Convex generará los tipos oficiales en `convex/_generated/`.
3. En los ajustes del despliegue de Convex, configura estas variables de entorno:
   - `RESEND_API_KEY`
   - `AUTH_EMAIL_FROM` (por ejemplo, `AMORA <auth@tu-dominio-verificado.com>`)
4. El registro por correo permanece desactivado hasta verificar un dominio remitente en Resend. Convex Auth envía los correos de verificación en modo de envío real.
5. Cuando `npx convex dev` termine de publicar el esquema y las funciones, ejecuta `npx convex deploy` para producción.

Nunca guardes secretos en el frontend, `.env.example` ni en Git. `.env.local` está excluido del repositorio.

Google OAuth está pospuesto y no está activo en esta versión. Cuando se habilite, configura credenciales OAuth en Google Cloud y autoriza `https://stoic-mandrill-63.convex.site/oauth/google/callback`.

## Conexión del frontend

La URL pública de Convex está definida en `.env.example` y en el workflow de GitHub Pages. Para desarrollo local, crea `.env.local` con `VITE_CONVEX_URL=https://stoic-mandrill-63.convex.cloud`.

## GitHub Pages

1. Habilita Pages en `Settings > Pages`.
2. Elige `GitHub Actions` como fuente.
3. Sube el repositorio a la rama `main`.
4. Ejecuta el workflow `Deploy AMORA to GitHub Pages`.

La aplicación se publica en `https://chuma4235.github.io/Amore-Tropic/`.
