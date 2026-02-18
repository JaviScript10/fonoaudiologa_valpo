# 🎙️ Cinthya López Suazo - Fonoaudióloga · Web Profesional

Sitio web profesional optimizado para SEO local, generación de contactos vía WhatsApp y posicionamiento en Google para búsquedas de fonoaudiología en Valparaíso, Chile.

## 🚀 Deploy en Vercel (gratis, inmediato)

### Opción 1: Con GitHub (recomendado)

1. Sube este proyecto a GitHub: `git init && git add . && git commit -m "Initial commit" && git remote add origin TU_REPO && git push`
2. Ve a [vercel.com](https://vercel.com) → New Project
3. Importa tu repositorio de GitHub
4. Vercel detecta Next.js automáticamente
5. Click "Deploy" → ¡Listo! Tienes una URL pública en segundos

### Opción 2: Vercel CLI

```bash
npm install -g vercel
cd cinthya-fono
vercel
```

### Opción 3: Deploy directo (arrastrar carpeta)

1. Ejecuta `npm run build`
2. Ve a [vercel.com/new](https://vercel.com/new)
3. Arrastra la carpeta `.next`

---

## 💻 Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## 🌐 Cuando tengas dominio propio (cinthyalopez.cl)

1. Compra el dominio (NIC.cl para `.cl`)
2. En Vercel: Project Settings → Domains → Add Domain
3. Configura los DNS según indica Vercel
4. HTTPS automático (gratis con Let's Encrypt)

---

## 📁 Estructura del proyecto

```
src/
├── pages/
│   ├── index.js          # Página principal
│   ├── _app.js           # App wrapper
│   ├── _document.js      # Schema.org + HTML base
│   └── blog/
│       ├── index.js      # Lista de artículos
│       └── [slug].js     # Artículo individual
├── components/
│   ├── Header.js         # Navegación responsive
│   ├── Hero.js           # Sección principal
│   ├── Services.js       # 6 servicios
│   ├── Blog.js           # Preview blog
│   ├── Testimonials.js   # 6 testimonios
│   ├── AboutMe.js        # Sobre mí + foto
│   ├── Contact.js        # Formulario + WhatsApp
│   ├── Footer.js         # Pie de página
│   ├── WhatsAppFloat.js  # Chatbot flotante
│   └── SEOHead.js        # Meta tags dinámicas
├── lib/
│   └── config.js         # Datos de contacto, mensajes WhatsApp
└── styles/
    └── globals.css       # Estilos globales
public/
├── sitemap.xml
├── robots.txt
└── cinthya-lopez.jpg     # Foto profesional
```

---

## 🎯 SEO implementado

- ✅ Meta title y description únicos por página
- ✅ Open Graph para redes sociales
- ✅ Schema.org MedicalBusiness
- ✅ Geo tags para SEO local (Valparaíso)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ URLs amigables
- ✅ Imágenes con alt text
- ✅ Mobile first
- ✅ Semantic HTML (main, article, section, nav)
- ✅ Accesibilidad básica (WCAG)

---

## 📱 Chatbot WhatsApp

El botón flotante verde tiene opciones preconfiguradas:
- 📅 Agendar cita
- 💰 Consultar precios  
- 🧒 Lenguaje infantil
- 🦻 Limpieza de oído
- 💻 Atención online
- 💬 Consulta general

Para cambiar el número: edita `src/lib/config.js` → `phone`

---

## 📝 Personalización rápida

### Cambiar datos de contacto
Edita `src/lib/config.js`

### Cambiar foto de perfil
Reemplaza `public/cinthya-lopez.jpg`

### Cambiar colores
Edita `tailwind.config.js` → `theme.extend.colors`

### Agregar nuevo artículo al blog
En `src/pages/blog/[slug].js`, agrega un nuevo objeto en `const posts = {...}`

---

## 📈 Estrategia SEO - Primeros 3 meses

### Mes 1: Fundamentos
- [ ] Subir el sitio a Vercel con dominio .cl
- [ ] Configurar Google Search Console
- [ ] Crear/optimizar Google My Business
- [ ] Pedir primeras reseñas a pacientes actuales

### Mes 2: Contenido
- [ ] Publicar 2 artículos nuevos en el blog
- [ ] Crear Instagram con contenido educativo
- [ ] Compartir artículos del blog en redes
- [ ] Solicitar reseñas a más pacientes

### Mes 3: Backlinks
- [ ] Registrar en directorios médicos chilenos
- [ ] Colaborar con pediatras para referencias
- [ ] Aparecer en directorios locales de Valparaíso
- [ ] Conectar con otras profesionales de salud

---

## 🔑 Palabras clave objetivo (para Google)

**Volumen alto:**
- "fonoaudióloga Valparaíso"
- "fonoaudiología Valparaíso"
- "terapia del habla Valparaíso"

**Volumen medio (más fácil de posicionar):**
- "limpieza de oído Valparaíso"
- "estimulación temprana Valparaíso"
- "fonoaudióloga online Chile"
- "lenguaje infantil Valparaíso"

---

Hecho con ❤️ para Cinthya López Suazo · Fonoaudióloga · Valparaíso, Chile
