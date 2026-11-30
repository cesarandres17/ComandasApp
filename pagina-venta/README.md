# Página de venta (borrador v0.1)

Sitio de venta del software de restaurantes. Vue 3 + Vite + TypeScript + Tailwind CSS 4.
El nombre "Sazón" es provisional.

```bash
npm install
npm run dev            # servidor local
npm run build          # sitio para producción (dist/)
npm run build:preview  # un solo HTML autocontenido para compartir
```

## Despliegue en Cloudflare
`wrangler.jsonc` publica `dist/` como sitio estático en el Worker `comandas`.

```bash
npm run build
npx wrangler deploy
```

Si se despliega desde GitHub (Workers Builds), en Settings > Build:
- Rama: `cesar` (o la que se use para producción)
- Root directory: `pagina-venta`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

## Estructura
- `src/components/` una sección por archivo (NavBar, Hero, FeatureTabs, Owner, Delivery, Kitchen, Trust, Pricing, SummaryFaq, FinalCta).
- `src/components/Person.vue` retratos ilustrados provisionales. Pasa `photo="/fotos/archivo.jpg"` para mostrar una foto real en el mismo marco.

## Pendiente
- Fotos reales de personas (dueña, mesera, chef, domiciliario) y de los cofundadores.
- Nombre, logo, precios y cifras definitivas.
- Enlaces reales de demo, registro y WhatsApp.
