# AMORA

AMORA es una plataforma de citas para mayores de 18 años del Trópico de Cochabamba.

## Desarrollo local

```bash
npm install
npm run dev
```

El frontend usa Vite, React y TypeScript. Convex es el backend central.

## Configuración de Convex

1. Ejecuta `npx convex dev` e inicia sesión en la cuenta propietaria del proyecto.
2. Vincula el directorio al despliegue `stoic-mandrill-63`.
3. Configura los proveedores de autenticación en Convex:
   - Google OAuth.
   - Password para correo y contraseña.
4. Define en Convex las variables secretas del proveedor Google.
5. Ejecuta `npx convex deploy` para publicar las funciones y tablas.

Las credenciales privadas no deben almacenarse en este repositorio.

## Google OAuth

Crea una credencial OAuth en Google Cloud, autoriza el dominio de GitHub Pages y configura el callback proporcionado por Convex Auth. No compartas el secreto de cliente en el frontend.

## Correo electrónico

Para verificaciones y recuperación por correo se requiere configurar un proveedor compatible, como Resend, desde el entorno de Convex.

## GitHub Pages

1. Habilita Pages en `Settings > Pages`.
2. Elige `GitHub Actions` como fuente.
3. Sube el repositorio a la rama `main`.
4. Ejecuta el workflow `Deploy AMORA to GitHub Pages`.

La aplicación se publica en `https://chuma4235.github.io/Amore-Tropic/`.
