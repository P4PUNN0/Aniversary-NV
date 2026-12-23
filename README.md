# Plantilla Web Interactiva de Aniversario

Experiencia web romántica e interactiva hecha con **HTML5, CSS3 y JavaScript ES6 puro** (sin frameworks ni dependencias externas). Todas las ilustraciones (medidor, cajas de regalo, ramo de flores, Polaroid por defecto y sello de lacre) son **SVG integrados**.

## Vista previa

| Medidor de Amor (`0% → 1000%`) | Hub de Sorpresas y Personalizar Colores |
| :---: | :---: |
| ![Medidor de Amor](./IMAGES/image.png) | ![Hub de Regalos y Personalizar Colores](./IMAGES/image%20copy.png) |

## Qué incluye
- **Barra superior "Personalizar Colores"** en tiempo real (guardada en `localStorage`):
  - **Rosa Clásica** (por defecto)
  - **Coral & Salvia** (`#99B898`, `#FECEAB`, `#FF847C`, `#E84A5F`, `#2A363B`)
  - **Bosque & Dorado** (`#0B3A2B`, `#1D5C45`, `#C2A55F`, `#2B2B2B`, `#F7F1E1`)
  - Selectores manuales + botón **Restablecer**
- **Ventana 1 — Medidor de Amor (0% a 1000%)**: gauge semicircular animado con textos dinámicos y desbloqueo de sorpresas al 1000%.
- **Ventana 2 — Hub de Sorpresas**: 4 cajas de regalo interactivas con insignia `VISTO` persistida en `localStorage`.
- **Regalo #1 — Tu Ramo de Aniversario**: ramo SVG central con 6 tarjetas de dedicatorias editables.
- **Regalo #2 — Recuerdos, Música y Vales**:
  - Tarjeta Polaroid opcional (con carga de imagen y pie de foto editable guardados en `localStorage`).
  - Reproductor HTML5 Audio con soporte para playlist en `MUSIC/`, carga de audio local (`.mp3`/`.ogg`/`.wav`) y melodía romántica de cajita musical integrada (Web Audio API) si no hay archivos cargados.
  - Vales románticos coleccionables con estado **Canjeado**.
- **Regalo #3 — Carta Desde Mi Corazón**: carta con borde decorativo y sello de lacre SVG.
- **Regalo #4 — Sorpresa Secreta (3 pasos)**: flores interactivas → mensaje gigante **`TE AMO`** → calendario interactivo para marcar una fecha especial y copiar el recordatorio.
- **Ventana inferior `Style.css`**: muestra en vivo la paleta activa (opcional).

## Cómo personalizarla
Edita únicamente el objeto `CONFIG` al inicio de `app.js`:

1. **Activar o desactivar módulos globales** (`CONFIG.modules`):
   - `showColorBar`: muestra u oculta la barra superior **Personalizar Colores**.
   - `showCodeWindow`: muestra u oculta la ventana inferior `Style.css`.
   - `showFloatingHearts`: muestra u oculta los corazones flotantes del fondo.
2. **Opciones del Regalo #2** (`CONFIG.memory`):
   - `showPhoto`: `true` muestra la tarjeta Polaroid; `false` la elimina del DOM y centra el reproductor.
   - `showPhotoUpload`: muestra u oculta el botón **Cambiar foto**.
   - `showVouchers`: muestra u oculta la sección de vales.
   - `showAudioUpload`: muestra u oculta el botón para subir audio local.
3. **Agregar tu propia música**:
   - Coloca tus archivos `.mp3` dentro de la carpeta `MUSIC/`.
   - Agrégalos en el arreglo `CONFIG.memory.music.playlist` en `app.js` (hay ejemplos comentados ahí mismo).
4. **Textos, dedicatorias, vales, carta y calendario**:
   - Edita `CONFIG.meter`, `CONFIG.hub`, `CONFIG.bouquet`, `CONFIG.memory.vouchers`, `CONFIG.letter` y `CONFIG.calendar`.

## Cómo abrirla localmente
Abre `index.html` directamente en tu navegador o levanta un servidor local:

```bash
python3 -m http.server 8000
```

Luego entra a `http://localhost:8000`.

## Cómo publicarla gratis
Puedes publicarla como sitio estático en **GitHub Pages**, **Cloudflare Pages** o **Cloudflare Workers Static Assets** (`npx cf deploy .`). Si quieres ocultar los controles de personalización antes de compartirla, pon `showColorBar: false` y `showCodeWindow: false` en `app.js`.
