# Portfolio · Caroline M. (mina-45b)

## Descripción
Portafolio web personal estilo cute-profesional con influencia japonesa y tecnológica. Construido con HTML, CSS y JavaScript vanilla. Sin frameworks ni dependencias (excepto particles.js vía CDN).

## Estructura del proyecto
```
portafolio/
├── index.html                   # Página principal (290 líneas, 6 secciones)
├── css/
│   └── styles.css               # Estilos (1480 líneas, full responsive)
├── js/
│   └── script.js                # Interactividad (419 líneas, 14+ funciones)
├── assets/
│   └── icons.svg                # Sprite SVG con 22 iconos personalizados
└── memory.md                    # Documentación del proyecto
```

## Secciones del portafolio (orden en página)
| # | Sección | ID | Contenido |
|---|---------|----|-----------|
| 1 | Hero | `#home` | Avatar + typing effect + bio + CTA buttons |
| 2 | Sobre mí | `#about` | Bio personal + datos + quote japonés |
| 3 | Skills | `#skills` | Barras de lenguajes + grid de tecnologías |
| 4 | Proyectos | `#projects` | 8 tarjetas de proyecto con hover effects |
| 5 | Currículum | `#cv` | Tarjeta personal + timeline + tech tags + idiomas |
| 6 | Contacto | `#contact` | GitHub, email, teléfono + footer |

## Datos de la persona
- **Nombre**: Caroline M.
- **Usuario GitHub**: mina-45b
- **Ubicación**: Barcelona, España
- **Bio**: („• ֊ •„)੭ Hola! Soy Caroline, una aprendiz de programación. ¡Acompáñame en mi viaje para descubrir si pertenezco al lado de la luz o de las sombras del código!
- **Repos públicos**: 25 (23 con código)
- **Lenguajes**: Java (52%), HTML (30%), TypeScript (9%), JavaScript (4%), Python (4%)
- **Programando desde**: 2023

## Estilo visual
- **Colores**: Rosa `#ff6b9d`, Púrpura `#c44dff`, Cian `#00d4ff` sobre fondo oscuro `#0f0f1a`
- **Tipografía**: Inter (principal) + Noto Sans JP (japonés)
- **Estética**: Cute + tech, influencia japonesa (kanjis, quotes), elementos de gatos
- **Cursor personalizado**: Huella de gato SVG normal, cara de gato SVG en hover de links

## Arquitectura de Navegación

### Navbar (`index.html:18-42`)
- Posición fixed con glassmorphism (backdrop-filter: blur(20px))
- **Auto-hide**: Se oculta al scrollear hacia abajo, reaparece al subir (threshold: 80px)
- **Brand morphing**: El texto de la marca cambia según la sección activa (`&lt;/&gt; Caroline` en home, nombre de sección en otras)
- **Nav pill**: Indicador deslizante que sigue a la sección activa con transición elástica
- **Subrayado animado**: `::after` en cada link con width animada (40% hover, 60% active)
- **Mobile**: Menú hamburguesa con panel lateral derecho (75% ancho, overlay)
- **Scroll spy**: Detecta sección vía `IntersectionObserver` offsetTop en `handleScroll()`

### Brand sections (`index.html:20-26`)
```html
<span class="brand-text" data-section="home">&lt;/&gt; Caroline</span>
<span class="brand-section" data-section="about">Sobre mí</span>
<span class="brand-section" data-section="skills">Skills</span>
<span class="brand-section" data-section="projects">Proyectos</span>
<span class="brand-section" data-section="cv">Currículum</span>
<span class="brand-section" data-section="contact">Contacto</span>
```

## Mapa de funciones JavaScript (`js/script.js`)

| Función | Línea | Rol |
|---------|-------|-----|
| `svgIcon(id, cls)` | 1 | Helper para inyectar SVGs del sprite |
| `typeEffect()` | 95 | Typing effect con delete rápido (35ms) / write lento (75ms) |
| `renderLangBars()` | 134 | Genera barras de lenguajes desde `langStats` |
| `renderProjects()` | 154 | Genera tarjetas de proyectos desde array `projects` |
| `initParticles()` | 170 | Inicializa particles.js con colores rosa/púrpura/cian |
| `initStaggerReveal()` | 192 | IntersectionObserver para fade-up escalonado (`.stagger-item`, `.stagger-child`) |
| `initNavbar()` | 208 | Toggle hamburguesa, scroll shrink, CV download placeholder |
| `initScrollManager()` | 247 | RAF-throttled scroll handler + progress bar |
| `handleScroll()` | 261 | Core: progress bar, navbar auto-hide, scroll spy, parallax headers |
| `updateNavPill(section)` | 319 | Mueve la pill deslizante y activa nav links |
| `updateBrand(section)` | 342 | Cambia el texto de la marca según sección activa |
| `initCardEffects()` | 355 | Efecto de luz que sigue el ratón en project cards (CSS custom props) |
| `initCursorGlow()` | 364 | Glow circular que sigue al mouse |
| `initRippleEffect()` | 376 | Onda expansiva en cada click |
| `initSkillBars()` | 387 | Anima las fill bars al hacer scroll (IntersectionObserver) |
| `initCatPaws()` | 400 | Huellas de gato en cada click |

### Datos duros en JS

**langStats** (`script.js:5-11`):
```js
Java: { count:12, color:'#e76f00', icon:'coffee' }
HTML: { count:7, color:'#e34c26', icon:'globe' }
TypeScript: { count:2, color:'#3178c6', icon:'book' }
JavaScript: { count:1, color:'#f7df1e', icon:'jsdiamond' }
Python: { count:1, color:'#3776AB', icon:'snake' }
```

**projects** (`script.js:14-71`): 8 proyectos con name, repo, desc, lang, icon.
Repos reales de mina-45b: `MP09_Chat-Encriptado`, `WordleGameTCP`, `FlappyBird_Mejoras`, `MonroysRecipes`, `lista-tareas`, `maravillas-del-mundo`, `clientes`, `practicaFlex`.

**phrases** (`script.js:73-82`): 8 frases rotativas para el typing effect.

**Contacto** (hardcodeados en HTML, inventados):
- Email: `caroline.dev.cat@gmail.com`
- Teléfono: `+34 666 666 666`
- GitHub: `github.com/mina-45b`

## Sección Currículum (`#cv`)

### Estructura HTML (`index.html:165-242`)
- **Layout**: 2 columnas (1fr tarjeta sticky + 1.2fr detalles)
- **Tarjeta izquierda**: `.cv-card` con position:sticky (top:6rem), avatar catcoder, nombre, ubicación, botón descarga
- **Detalles derecha**: 3 bloques ordenados verticalmente
  - **Educación**: Timeline con línea gradiente rosa->púrpura y dots animados
  - **Tecnologías**: Tech tags con hover effect (pill, translateY, background highlight)
  - **Idiomas**: Lista con niveles: Nativo (cian), Intermedio (púrpura), Principiante (rosa)

### CV Download Button (`script.js:230-243`)
- Placeholder interactivo con 3 estados: "Descargar" -> "Generando..." (spinner 1.5s) -> "Próximamente" (check 2s) -> reset
- Preparado para conectar con generación real de PDF

### CSS Timeline (`styles.css:1099-1159`)
- `::before` línea vertical gradiente de 2px
- Dots circulares de 12px con box-shadow para efecto anillo
- Padding-left 1.5rem para alineación

## Animaciones y efectos (`styles.css`)

| Animación | Línea | Elemento |
|-----------|-------|----------|
| `fadeUp` | 1054 | Hero content initial load |
| `float` | 1058 | Divider icons, floating |
| `spin` | 1063 | Avatar ring |
| `blink` | 1067 | Typing cursor |
| `scrollWheel` | 1071 | Mouse scroll indicator |
| `heartbeat` | 1076 | Footer heart icon |
| `sway` | 1083 | Cat icons, paws |
| `earWiggle` / `earWiggleRight` | 1089/1099 | Cat ears en avatar |
| `stretch` | 1105 | Catcoder text ("programando...") |
| `rippleAnim` | 179 | Click ripple effect |
| `pawFade` | 390 (JS) | Paw trail on click |
| `shakeReveal` | 1123 | Shake reveal on click |
| `borderSpin` | 899 | Gradient border on project card hover |

## Sistema de iconos SVG
Sprite en `assets/icons.svg` con 22 símbolos referenciados via `<use href="assets/icons.svg#id">`.

**Iconos**: sakura, zap, rocket, mail, cat, ear, paw, heart, lock, gamepad, bird, cooking, check, monument, users, ruler, coffee, globe, book, jsdiamond, snake, catcoder

- Trazos redondeados, stroke-width 1.3-1.5
- Heredan `currentColor`
- Tamaño controlado por clase `.svg-icon` (1em, fill:none, stroke:currentColor)

## Cursores SVG
Inline en CSS (`body` y `a` selectors):
- **Normal**: 5 elipses rosas formando huella
- **Hover**: Cara de gato con paths (stroke + circles)

## Responsive Design
| Breakpoint | Cambios principales |
|------------|---------------------|
| 1024px | .about-content, .cv-content → 1 columna |
| 768px | Nav pill hidden, hamburger menu, layout stacks, fonts reducidos |
| 480px | Hero actions vertical, tech-grid 2 col, padding reducido |

## Datos de contacto (inventados)
- **Email**: caroline.dev.cat@gmail.com
- **Teléfono**: +34 666 666 666
- **GitHub**: github.com/mina-45b

## Mejoras futuras potenciales
- [ ] Conectar con GitHub API real para proyectos dinámicos
- [ ] Sección de blog / artículos técnicos
- [ ] Modo claro/oscuro con CSS custom properties + toggle
- [ ] Internacionalización i18n (es/jp/en)
- [ ] Subir CV real en PDF (reemplazar placeholder)
- [ ] Formulario de contacto funcional (EmailJS o similar)
- [ ] Testimonios o reviews
- [ ] Lightbox para screenshots de proyectos
- [ ] Optimización SEO (meta tags, Open Graph)
- [ ] PWA (service worker, manifest)
- [ ] Timeline interactiva en About
- [ ] Filtros en proyectos por lenguaje
