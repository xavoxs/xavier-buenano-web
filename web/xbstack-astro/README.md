# XBStack.io — Sitio Web Oficial (Astro + Tailwind CSS)

## 1. Instalación rápida
```bash
npm install
npm run dev
```

## 2. Sobre tu retrato (Eliminar fondo amarillo)
1. Toma tu retrato original (`saco gris y camisa blanca`) y pásalo por **remove.bg** o Photoshop/Photopea para dejar el fondo transparente (`.png`).
2. Guárdalo en: `public/images/xavier-portrait.png`
3. El componente `src/components/Founder.astro` ya está programado con un fondo **Studio Dark Obsidian (`#070B14` → `#1E293B`)**, rejilla arquitectónica sutil y borde luminoso `Cyan` para que tu saco gris y camisa blanca contrasten con estética ejecutiva y tecnológica.

## 3. Conectar tu Webhook de n8n
En `src/pages/index.astro`, reemplaza `https://TU_INSTANCIA_N8N/webhook/xbstack-diagnostico` por tu URL real de producción en n8n.
