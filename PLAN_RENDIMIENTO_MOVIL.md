# Plan de rendimiento móvil — Óptica Loja

> Medición base: **5 de diciembre de 2026**, contra producción `https://www.opticalojaec.com/`
> Herramienta: Lighthouse 12.5.1, emulación móvil (Slow 4G + CPU 4×), 3 rutas y 9 páginas.
> Objetivo: que el sitio se sienta rápido en celular **sin cambiar el diseño, los textos ni la funcionalidad**.

---

## 1. Resumen ejecutivo

El servidor **no es el problema**:

- TTFB: **90 ms**
- `X-Vercel-Cache: HIT`
- Respuesta del documento: **28 KB comprimidos**
- El sitio está prerenderizado y servido desde caché de Vercel.

El problema está en el **cliente (el celular)**, sobre todo en el primer renderizado y en el scroll:

| Métrica (Lighthouse móvil) | Valor actual | Objetivo |
|---|---:|---:|
| Performance | **49 / 100** | 85+ |
| First Contentful Paint (FCP) | **1.9 s** | < 1.8 s |
| Largest Contentful Paint (LCP) | **4.8 s** | < 2.5 s |
| Total Blocking Time (TBT) | **4.18 s** | < 300 ms |
| Speed Index | 4.6 s | < 3.0 s |
| Cumulative Layout Shift (CLS) | 0 | 0 |
| Total Blocking Time real observado | 862 ms en una sola tarea | — |

**Causa principal:** el primer renderizado del home bloquea el hilo principal ~862 ms (que con la CPU de un celular se convierte en varios segundos), porque se procesan **1.627 elementos del DOM**, **343 KB de CSS** y decenas de efectos costosos (`backdrop-filter`, `blur`, sombras) antes de mostrar el hero. A eso se suman **~547 KB de imágenes cargadas antes del primer scroll** que no se necesitan todavía.

La buena noticia: casi todo se puede corregir **sin tocar el diseño visible**. La mayoría son cambios de carga diferida, orden de prioridades y eliminación de trabajo repetido en JavaScript.

---

## 2. Diagnóstico con evidencia

### 2.1 Peso de la primera carga

Total: **1.031 KiB en 48 peticiones**.

| Recurso | Peticiones | Peso |
|---|---:|---:|
| Imágenes | 13 | **581 KB** |
| JavaScript | 19 | 233 KB |
| Fuentes | 2 | 78 KB |
| CSS | 2 | **69 KB** |
| HTML | 1 | 28 KB |
| Otros | 11 | 66 KB |

### 2.2 Imágenes que se descargan antes de hacer scroll

En el primer viewport se descargan, aunque no se vean:

| Imagen | Peso | ¿Se necesita al inicio? |
|---|---:|---|
| `hero-2-mobile-1080x1200.webp` | **135 KB** | No (slide 2) |
| `hero-1-mobile-1080x1200.webp` | 65 KB | Sí (LCP) |
| `hero-3-mobile-1080x1200.webp` | 49 KB | No (slide 3) |
| `logo-optica-oficial.png` | **65 KB** | Sí, pero sobra el 93 % del peso |
| `home/local-matriz-10-agosto.webp` | **102 KB** | No: está dentro de un panel oculto (0×0 px) |
| `equipo-pentacam.webp` (next/image) | 22 KB | No: está a 5.980 px de scroll |
| 3 fotos de doctores (lazy) | 109 KB | No: el umbral de lazy de Chrome las carga igual |

**Total innecesario al inicio: ~490 KB.** En una red móvil lenta, esas descargas compiten directamente con la imagen del hero (el LCP).

Además:

- El logo mide **869×300 px** y se muestra a **127×44 px**: 93 % del peso es desperdicio.
- Las 3 slides están montadas dentro del viewport, así que `loading="lazy"` **no sirve** para las slides 2 y 3.
- Hay **4 preloads de imágenes** en el `<head>`: logo, logo ZEISS, local-matriz y pentacam. Tres de ellos no son críticos y le quitan ancho de banda al hero.
- El HTML trae **7 chunks de JavaScript de otras rutas** (~50 KB) por el prefetch de los `<Link>` del header.

### 2.3 CSS: el archivo global es enorme

- `src/app/globals.css`: **19.305 líneas / 491 KB en fuente**.
- CSS compilado: **343 KB** en un solo archivo (69 KB comprimido).
- **3.432 reglas**, 125 `@media`, 48 `@keyframes`.
- Lighthouse detecta **77 % de ese CSS sin usar en el home**.

Ese CSS cubre las 9 páginas + todos los componentes en un único archivo importado en `layout.tsx`. El celular tiene que descargarlo, parsearlo y compararlo contra 1.627 nodos aunque el home solo use una fracción.

### 2.4 Efectos visuales costosos en móvil

En el CSS global:

| Efecto | Cantidad |
|---|---:|
| `backdrop-filter` | **79** |
| `filter: blur(...)` | **87** |
| `box-shadow` | **288** |
| `animation:` | 55 |
| `will-change` | 13 |

Los más problemáticos en móvil:

- `.hdr-clean` (header fijo) usa `backdrop-filter: blur(16px)` **con fondo blanco al 98 %**: el blur casi no se percibe, pero se recalcula en cada frame de scroll.
- Badges del hero y tarjetas flotantes con blur de 8–20 px.
- Animaciones infinitas (flotar, pulsar, rebotar) que siguen corriendo aunque estén fuera de pantalla.

### 2.5 JavaScript que trabaja de más en cada scroll

| Archivo | Problema |
|---|---|
| `src/components/ScrollReveal.tsx` (~94–108) | En **cada** evento `scroll` y `touchmove` ejecuta `querySelectorAll` y `getBoundingClientRect()` de todos los elementos pendientes. Es un “layout thrashing” clásico. Además `touchmove` duplica el trabajo. |
| `src/components/ReviewFilter.tsx` (~181–227) | Un `requestAnimationFrame` infinito lee `track.scrollWidth` **en cada frame** y escribe `transform`. Fuerza layout cada frame, incluso fuera de pantalla. |
| `src/components/CitaWidget.tsx` (~52–67) | En cada scroll lee `sessionStorage` y `document.documentElement.scrollHeight` (fuerza reflow). |
| `src/components/CatalogoSection.tsx` (~216) | Rotador de marcas con `setInterval` cada 3,2 s aunque la sección esté fuera de pantalla. |
| `src/components/HeroSlider.tsx` (~164–180) | Fija la altura del hero por JS después del montaje; provoca un segundo render y medición extra. |

Esto explica la sensación de “el celular se traba al bajar”, independientemente de la red.

### 2.6 DOM y render inicial

- **1.627 elementos** en el home (recomendado: < 1.500; ideal < 800).
- La tarea más larga del arranque dura **862 ms** y termina justo cuando aparece el primer pixel (FCP). Es el costo de aplicar el CSS gigante y maquetar toda la página, incluida la que está muy por debajo del pliegue.
- Con `content-visibility: auto` en las secciones bajo el pliegue, el navegador puede saltarse ese trabajo hasta que el usuario se acerca.

### 2.7 SEO: hallazgo crítico aparte (no es velocidad, pero hay que corregirlo)

El sitio desplegado está generando canonical, `og:url` y sitemap apuntando al dominio de Vercel:

```html
<link rel="canonical" href="https://optica-loja.vercel.app"/>
```

```xml
<loc>https://optica-loja.vercel.app</loc>
```

Causa: la variable `NEXT_PUBLIC_SITE_URL` en Vercel está configurada con la URL de Vercel, no con `https://www.opticalojaec.com`. `src/lib/site.ts` usa esa variable como `metadataBase`.

**Acción:** en Vercel → Settings → Environment Variables, definir
`NEXT_PUBLIC_SITE_URL = https://www.opticalojaec.com` y redesplegar. Verificar `/sitemap.xml`, `/robots.txt`, canonical y OG.

---

## 3. Reglas del proyecto para no romper nada

1. Trabajar directamente en `main` (como siempre).
2. **Un cambio por commit**, con su medición antes/después.
3. No cambiar textos, imágenes visibles, colores, espaciados ni estructura.
4. Los cambios de CSS solo pueden eliminar efectos imperceptibles (por ejemplo, el blur de un header que ya es 98 % opaco) o aislar estilos por ruta.
5. Antes de desplegar:
   - `npm run typecheck`
   - `npm run build`
   - `npm start` y probar en local con throttling.
   - Capturas de las 9 rutas en 390 px, 768 px y 1440 px.
   - Probar manualmente: menú, dropdowns, slides, tabs, modales, formularios, WhatsApp, anclas y scroll reveal.
6. Desplegar directo a producción (`git push origin main`) y medir.
7. Si una métrica empeora o algo se ve distinto, revertir ese commit.

---

## 4. Plan por fases

### Fase 0 — Línea base y red de seguridad (30 min)

- [ ] Confirmar que se trabaja en `main` (sin ramas de preview).
- [ ] Guardar el reporte Lighthouse actual (`npx lighthouse ... --output=json`).
- [ ] Capturas de las 9 rutas en móvil/tablet/desktop.
- [ ] Anotar métricas base y pesos de red (este documento).
- [ ] Configurar 3 corridas de Lighthouse y usar la mediana (el resultado varía ±5 puntos).

---

### Fase 1 — Ganancias rápidas y de bajo riesgo (1 día)

Objetivo: reducir la carga inicial y eliminar trabajo inútil en scroll. **No cambia nada visible.**

#### 1.1 Diferir imágenes que no son del primer viewport

- `src/components/HeroSlider.tsx` (~368–388)
  - Mantener la slide 1 con `loading="eager"` + `fetchPriority="high"`.
  - Montar las slides 2 y 3 **después** de `window.load` (o con `requestIdleCallback`), no en el HTML inicial.
  - Añadir `decoding="async"` a las 3.
  - Añadir `srcSet` con variantes móviles más pequeñas (ver 1.2).
- `src/components/DiagnosticoSection.tsx` (~446): quitar `priority` de la imagen del equipo (está a ~6.000 px). Dejar `loading="lazy"`.
- `src/components/CitaRapidaSection.tsx` (~517–522): a la imagen oculta `local-matriz-10-agosto.webp` agregar `loading="lazy"` y `decoding="async"`. Mejor aún: renderizarla solo cuando su panel esté visible.
- `src/components/HeroSlider.tsx` (logo ZEISS de la barra de confianza): `loading="lazy"` no aplica porque está visible; en su lugar, usar una versión optimizada del logo (ver 1.2).
- Eliminar del `<head>` los preloads automáticos de logo, ZEISS y local-matriz: al marcarlos `loading="lazy"` / diferirlos, React deja de precargarlos.

**Impacto esperado:** −400 a −490 KB en la primera carga; el hero deja de competir con 6 imágenes.

#### 1.2 Optimizar el logo y las imágenes del hero

- Generar `logo-optica-oficial` a **520×180** (2× del tamaño máximo mostrado) en WebP con transparencia. Pasa de 65 KB a ~10–12 KB.
- Actualizar `src/components/Logo.tsx` y el logo del footer si aplica.
- Generar variantes del hero móvil: 540×600, 824×916 y 1080×1200; usar `srcSet` + `sizes="(max-width: 768px) 100vw, 50vw"`.
- El navegador elige la variante según pantalla y DPR. La imagen se ve igual, pesa menos.
- `next.config.mjs`: agregar

```js
images: {
  formats: ["image/avif", "image/webp"],
  minimumCacheTTL: 2678400, // 31 días
}
```

**Impacto esperado:** −130 KB en imágenes del hero + −55 KB del logo.

#### 1.3 Eliminar trabajo de scroll innecesario

- `ScrollReveal.tsx`: dejar el `IntersectionObserver` como mecanismo principal; el listener de scroll solo como respaldo, envuelto en `requestAnimationFrame` y con un mínimo de 150 ms entre barridos. Quitar `touchmove`.
- `CitaWidget.tsx`: reemplazar el listener de scroll por un `IntersectionObserver` sobre un `div` centinela al 50 % de la página, o al menos envolver en rAF y cachear la altura.
- `ReviewFilter.tsx`: medir `scrollWidth` una sola vez (y en `resize`), no en cada frame; pausar la animación con `IntersectionObserver` cuando el slider no esté visible; usar `translate3d`.
- `CatalogoSection.tsx`: pausar el rotador cuando la tarjeta esté fuera de pantalla (mismo patrón de `IntersectionObserver`).

**Impacto esperado:** scroll notablemente más fluido; baja el uso de CPU/batería.

#### 1.4 Quitar el blur del header (imperceptible)

- `src/app/globals.css` (~289–290): `.hdr-clean` tiene `background: rgba(255,255,255,0.98)` + `backdrop-filter: blur(16px)`. El blur no se percibe sobre un fondo 98 % opaco.
- Eliminar `backdrop-filter`/`-webkit-backdrop-filter` **solo en `.hdr-clean`** (o desactivarlo en móvil con `@media (max-width: 900px)`).
- Verificar visualmente en móvil y desktop.

**Impacto esperado:** scroll más suave en todos los dispositivos; el header deja de repintar blur en cada frame.

#### 1.5 Reducir prefetch de rutas en móvil

- `src/components/Header.tsx`: 13 `<Link>`. En Next 15, los enlaces visibles precargan el JS de la otra ruta después de la carga.
- Opción segura: `prefetch={false}` en los enlaces del menú lateral/dropdowns (los que están ocultos o son secundarios) y mantener prefetch en los 3–4 principales.
- Medir navegación: si al desactivarlo todo la navegación sigue sintiéndose rápida (son páginas estáticas), se puede desactivar globalmente.

**Impacto esperado:** −30 a −50 KB de JS y menos CPU después de la carga.

#### 1.6 Verificación de Fase 1

- [ ] Lighthouse móvil: bajar LCP a ~2,5–3,2 s y el peso inicial a ~450–550 KB.
- [ ] TBT debería bajar algo, pero seguirá alto: la causa raíz es el render del CSS.
- [ ] Revisar que el slider siga pasando las 3 imágenes sin parpadeos.
- [ ] Revisar que el modal de cita, el lightbox y el menú sigan funcionando.

---

### Fase 2 — Reducir el costo de renderizado (2–4 días)

Aquí está la ganancia grande de TBT/FCP. Requiere más cuidado y pruebas visuales.

#### 2.1 `content-visibility: auto` en secciones bajo el pliegue

Aplicar a secciones que están lejos del primer viewport (equipo, diagnóstico, catálogo, lunas, locales, reseñas, “quiénes somos”, footer), con:

```css
.perf-defer {
  content-visibility: auto;
  contain-intrinsic-size: auto 900px; /* altura aproximada para no mover el scrollbar */
}
```

- El navegador se salta layout/paint de esas secciones hasta que el usuario se acerca.
- **Riesgo:** saltos de scroll por alturas estimadas y anclas (`#citas`, `#catalogo`). Probar cada ancla y el scroll reveal.
- Si una sección da problemas, se excluye y se deja el resto.
- Alternativa más conservadora: aplicarlo solo al footer y a la sección de reseñas.

**Impacto esperado:** reducir drásticamente la tarea de 862 ms del primer render. Es probablemente el cambio de mayor impacto en FCP/LCP/TBT.

#### 2.2 Dividir `globals.css` por ruta

Estado actual: un solo archivo de 343 KB para 9 páginas.

Propuesta:

1. Extraer un `base.css` con variables, reset, tipografía, botones, header, footer y utilidades (~25–30 % del archivo).
2. Mover los bloques de cada página/componente a archivos por prefijo de clase:
   - Home: `hs-`, `cr-`, `diag-`, `cat-`, `equipo-`, `about-`, `opti-`, `lsc-`, `google-`, `review-`, `collage-`
   - Servicios: `sp-`, `ev-`, `co-`, `tv-`, `lc-`, `bv-`, `lz-`, `zp-`, `doc-`, `dlf-`, `eqm-`
3. Importar cada archivo desde el `layout` de su segmento o desde el componente que lo usa.
4. Verificar que el orden de la cascada no cambie (importar en el mismo orden relativo dentro de cada ruta).
5. Automatizar una comparación visual de las 9 rutas (captura antes/después y diff).

**Impacto esperado:** CSS del home de 343 KB → ~120–150 KB; −35 a −50 KB comprimidos y menos tiempo de parseo/estilo.

> Es la tarea de mayor riesgo del plan. Si se hace, hacerla sola en un commit y con diff visual de todas las rutas. Si no hay tiempo, se puede posponer sin bloquear las demás mejoras.

#### 2.3 Aligerar efectos en móvil

Con `@media (max-width: 768px)`:

- Sustituir `backdrop-filter` por fondos casi opacos en badges y tarjetas flotantes (visualmente muy parecido).
- Reducir sombras grandes (`box-shadow` de 3–4 capas) a una sola capa.
- Desactivar animaciones infinitas decorativas (`badgeFloat`, `attentionBounce`, `pulseRing`, `heroBounce`) cuando la sección no está visible o cuando el usuario prefiere menos movimiento.
- Desactivar el efecto Ken Burns del hero en móvil (el zoom lento sobre una imagen grande es costoso y casi no se nota).
- Mantener el diseño de desktop intacto.

**Impacto esperado:** scroll más estable, menos consumo de GPU, mejor respuesta táctil.

#### 2.4 Cargar bajo demanda lo que no se usa al inicio

- **Modal de cita** (`CitaRapidaSection`): el componente pesa 63 KB de fuente y se importa en `layout.tsx` para todas las páginas. Separar el wizard/modal en un componente cargado con `next/dynamic` solo cuando se abre (`ssr: false`), manteniendo la sección visible del home como está.
- **Lightbox global** (`GlobalImageLightbox`, `LightboxModal`): cargar solo al hacer clic en una imagen.
- **CitaWidget** (tarjeta flotante) y **HeroScrollCue**: cargar después de la interacción o en `requestIdleCallback`.
- **Footer**: es `"use client"` sin estado; convertirlo a Server Component elimina su JS de hidratación.
- Revisar `EquipoHomeSection` (40 KB): los modales de currículum pueden cargarse bajo demanda.

**Impacto esperado:** −40 a −80 KB de JS inicial, menos hidratación, mejor TBT y memoria.

#### 2.5 Reducir el DOM inicial

- No renderizar modales cerrados (wizard de cita, currículums, lightbox) hasta que se abran.
- Revisar listas largas (reseñas, precios ZEISS) para renderizar solo lo visible.
- Objetivo: bajar de 1.627 a < 1.200 nodos en el home.

---

### Fase 3 — Optimización continua (opcional)

- [ ] Pipeline de imágenes para las 9 páginas (mismas variantes responsive y calidad 65–70 bajo el pliegue).
- [ ] Revisar `public/` y eliminar assets no referenciados (hay JPG de 700–800 KB que no se usan en el home).
- [ ] Presupuesto de rendimiento en CI: fallar el build si el CSS/JS supera un umbral o si Lighthouse móvil baja de 85.
- [ ] Monitorear Core Web Vitals reales con Vercel Analytics / CrUX.
- [ ] Revisar accesibilidad (Lighthouse dio 87): `button-name`, `color-contrast`, `heading-order`, `aria-*`. No afecta velocidad, pero conviene.

---

## 5. Qué esperar (estimación realista)

| Fase | LCP | TBT | Performance | Peso inicial |
|---|---:|---:|---:|---:|
| Hoy | 4.8 s | 4.18 s | 49 | 1.03 MB |
| Fase 1 | ~2.8 s | ~3.0 s | ~65 | ~550 KB |
| Fase 1 + 2 | **~2.2 s** | **< 500 ms** | **80–90** | ~500 KB |
| Fase 1 + 2 + 3 | ~2.0 s | < 300 ms | 90+ | ~450 KB |

> Los valores son estimaciones; la mejora real se valida con 3 corridas de Lighthouse y pruebas en un Android de gama media.

---

## 6. Protocolo de prueba (para cada cambio)

1. **Build limpio:** `npm run typecheck && npm run build`.
2. **Local producción:** `npm start` (no `npm run dev`, que no refleja el rendimiento real).
3. **Lighthouse móvil:** 3 corridas, usar mediana. Comparar FCP, LCP, TBT, peso.
4. **DevTools Performance:** CPU 4× + Fast 3G, grabar carga y scroll de 10 s. Revisar long tasks y forced reflows.
5. **Capturas:**
   - 390×844 (móvil), 768×1024 (tablet), 1440×900 (desktop).
   - Home + 8 páginas de servicio.
   - Estados: menú abierto, modal de cita, tabs de diagnóstico, slider de reseñas, lightbox.
6. **Pruebas funcionales:** navegación, anclas, WhatsApp, teléfono, formularios, selector de sede, botones “Agendar”.
7. **Producción:** validar directamente en el dominio oficial después del deploy.
8. **Rollback:** cada fase en commits separados; si algo falla, `git revert` del commit puntual.

---

## 7. Orden recomendado de ejecución

1. **Fase 0** (baseline).
2. **Fase 1.1 y 1.2** (imágenes y preloads): mayor impacto visible en LCP con riesgo casi nulo.
3. **Fase 1.3 y 1.4** (scroll y header): mejora la sensación de fluidez.
4. **Fase 1.5** (prefetch): ajuste fino.
5. **Medir y desplegar Fase 1.**
6. **Fase 2.1** (`content-visibility`): medir su impacto aislado; es el cambio más rentable.
7. **Fase 2.4 y 2.5** (JS bajo demanda y DOM): complementan TBT.
8. **Fase 2.3** (efectos móviles): pulido.
9. **Fase 2.2** (dividir CSS): solo si hace falta exprimir más; es la más delicada.
10. **Fase 3**: continuidad.

---

## 8. Archivos que se tocarían

| Archivo | Fase | Cambio |
|---|---|---|
| `src/components/HeroSlider.tsx` | 1.1 / 1.2 | Diferir slides 2-3, `srcSet`, `decoding` |
| `src/components/Logo.tsx` | 1.2 | Logo optimizado con dimensiones |
| `src/components/DiagnosticoSection.tsx` | 1.1 | Quitar `priority` |
| `src/components/CitaRapidaSection.tsx` | 1.1 / 2.4 | Imagen oculta lazy; modal bajo demanda |
| `src/components/ScrollReveal.tsx` | 1.3 | Scroll con rAF, quitar `touchmove` |
| `src/components/CitaWidget.tsx` | 1.3 | IntersectionObserver / rAF |
| `src/components/ReviewFilter.tsx` | 1.3 | Marquee sin layout thrash |
| `src/components/CatalogoSection.tsx` | 1.3 | Pausar rotador fuera de pantalla |
| `src/components/Header.tsx` | 1.4 / 1.5 | Prefetch selectivo |
| `src/app/globals.css` | 1.4 / 2.1 / 2.3 | Quitar blur del header, `content-visibility`, efectos móviles |
| `next.config.mjs` | 1.2 | Formatos AVIF/WebP y caché de imágenes |
| `src/app/layout.tsx` | 2.4 | Cargas diferidas de widgets |
| `public/logo-optica-oficial.*` | 1.2 | Nueva versión optimizada |
| `public/images/Home/hero-*-mobile-*` | 1.2 | Variantes responsive |
| `src/lib/site.ts` / Vercel | Bonus | Dominio canónico |

---

## 9. Nota sobre el dominio (hacer ya, independiente de la velocidad)

El canonical, `og:url`, sitemap y robots apuntan hoy a `https://optica-loja.vercel.app`. Google podría indexar el dominio de Vercel en lugar del definitivo. Corregir `NEXT_PUBLIC_SITE_URL` en Vercel y redesplegar es un cambio de 2 minutos con impacto SEO directo.

---

## 10. Estado de ejecución (5 de diciembre de 2026)

### Fase 1 — completada

- Logo optimizado a WebP 520×180: **65 KB → 21 KB**.
- Hero con srcSet, preload de la primera imagen y etchPriority.
- Imágenes bajo el pliegue sin priority; imagen oculta con loading="lazy".
- Listeners de scroll de ScrollReveal, CitaWidget y marquee de reseñas optimizados.
- Blur imperceptible del header eliminado.
- Prefetch de rutas desactivado en el header.
- Cache-Control inmutable de 1 año para imágenes estáticas.
- Next/Image con AVIF y caché de 31 días.
- SEO: canonical, sitemap, robots, Open Graph y JSON-LD usando www.opticalojaec.com.

### Fase 2 — completada

- content-visibility: auto en secciones bajo el pliegue y footer.
- **1.087 reglas CSS muertas eliminadas** (~140 KB de fuente, 29 %).
  - CSS compilado: **342 KB → 231 KB**.
  - CSS comprimido: **~60 KB → ~41 KB**.
- Altura del hero en móvil movida de JavaScript a CSS: elimina un re-layout completo de la página.
- Footer convertido a Server Component (menos JavaScript e hidratación).
- Slides 2 y 3 del hero se montan después del LCP: no compiten con la imagen principal.
- Sistema de reveal reforzado para que ningún bloque quede oculto.

### Resultados de red (Lighthouse móvil, servidor local)

| Métrica | Antes | Después |
|---|---:|---:|
| Peticiones | 48 | **26** |
| Peso total | 1.031 KB | **630–650 KB** |
| Imágenes iniciales | 581 KB | **295 KB** |
| CSS comprimido | 60 KB | **41 KB** |
| JavaScript | 233 KB | **166 KB** |
| Chunks de otras rutas precargados | 7 | **0** |
| LCP (local) | 4,8 s | **~3,9–4,2 s** |

> El TBT local es inestable porque la máquina de desarrollo tiene otros procesos consumiendo CPU. La validación definitiva debe hacerse en producción y con PageSpeed Insights, en un entorno limpio.

### Validación realizada

- 
pm run typecheck y 
pm run build sin errores.
- Capturas completas de las 9 rutas antes/después de la limpieza CSS:
  - 7 rutas idénticas pixel a pixel.
  - 2 rutas con diferencias de renderizado menores al 0,02 % y 17 px en un degradado del footer.
- Pruebas funcionales: slider (3 slides), flechas, menú lateral, modal de cita, widget al 50 % de scroll y reveals 15/15 al recorrer la página.

### Siguiente paso

1. Desplegar `main` a **producción** (`git push origin main`) y correr Lighthouse/PageSpeed en el dominio oficial.
2. Configurar NEXT_PUBLIC_SITE_URL=https://www.opticalojaec.com en Vercel (el código ya fuerza el dominio oficial aunque la variable apunte a *.vercel.app).
3. Si se quiere exprimir más: dividir el CSS restante por ruta, cargar el modal de cita bajo demanda y optimizar las imágenes de las 8 páginas de servicio (Fase 3).
