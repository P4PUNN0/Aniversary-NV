/* ==========================================================================
   CONFIGURACIÓN CENTRAL — PLANTILLA INTERACTIVA DE ANIVERSARIO
   Edita únicamente este objeto CONFIG para personalizar banderas de módulos,
   paletas, textos, fotos, música, dedicatorias, vales, carta y calendario.
   ========================================================================== */

const CONFIG = {
    pageTitle: "Nuestro Aniversario — Un Detalle Para Ti",

    // Banderas globales para mostrar u ocultar módulos de la interfaz
    modules: {
        showColorBar: true, // Barra superior "Personalizar Colores"
        showCodeWindow: true, // Ventana inferior decorativa tipo Style.css
        showFloatingHearts: true, // Corazones flotantes sutiles en el fondo
    },

    // Sistema de colores personalizable (guardado en localStorage)
    theme: {
        defaultPreset: "rosa",
        presets: {
            rosa: {
                name: "Rosa Clásica",
                bg: "#fdf2f6",
                bgAlt: "#fce4ee",
                surface: "#ffffff",
                accent: "#ec4882",
                accentStrong: "#9e1946",
                ink: "#4c2334",
            },
            coral: {
                name: "Coral & Salvia",
                // Paleta: #99B898, #FECEAB, #FF847C, #E84A5F, #2A363B
                bg: "#FECEAB",
                bgAlt: "#99B898",
                surface: "#fff9f4",
                accent: "#FF847C",
                accentStrong: "#E84A5F",
                ink: "#2A363B",
            },
            bosque: {
                name: "Bosque & Dorado",
                // Paleta: #0B3A2B, #1D5C45, #C2A55F, #2B2B2B, #F7F1E1
                bg: "#0B3A2B",
                bgAlt: "#1D5C45",
                surface: "#F7F1E1",
                accent: "#C2A55F",
                accentStrong: "#1D5C45",
                ink: "#2B2B2B",
            },
        },
    },

    // 1. Vista inicial: Medidor de Amor (0% a 1000%)
    meter: {
        kicker: "Edición Especial de Aniversario",
        eternityLabel: "eternidad",
        initialValue: 120,
        maxValue: 1000,
        buttonText: "Ir a Regalos de Aniversario",
        unlockHint: "Llega al 1000% para abrir tus sorpresas",
        unlockedHint: "¡Nivel máximo alcanzado! Toca el botón para abrir tus regalos ♥",
        states: {
            low: {
                // < 300%
                title: "¡Nuestro amor sigue subiendo...!",
                subtitle: "Arrastra el punto con el cursor hacia la derecha hasta el 1000%",
                chip: "Subiendo latidos ♥",
            },
            mid: {
                // 300% - 999%
                title: "¡Sobrecarga de amor de aniversario!",
                subtitle: "Ya casi llegamos al nivel máximo...",
                chip: "¡Sobrecarga romántica! ♥♥",
            },
            max: {
                // >= 1000%
                title: "¡Respuesta correcta: Te amo al 1000%!",
                subtitle: "Nivel de ternura desbloqueado al máximo",
                chip: "Amor infinito desbloqueado ∞",
            },
        },
    },

    // 2. Vista Hub de Regalos
    hub: {
        title: "¡Feliz Aniversario, Mi Vida!",
        subtitle: "Cada detalle fue hecho pensando en ti",
        backButtonText: "Volver al Medidor (1000%)",
        gifts: [
            {
                id: "bouquet",
                number: "Regalo #1",
                title: "Flores Eternas",
                hint: "Un ramo que nunca se marchita con seis dedicatorias",
            },
            {
                id: "memories",
                number: "Regalo #2",
                title: "Nuestra Canción, Foto y Vales",
                hint: "Recuerdos en Polaroid, música especial y vales coleccionables",
            },
            {
                id: "letter",
                number: "Regalo #3",
                title: "Carta de Mi Corazón",
                hint: "Palabras escritas especialmente para este día",
            },
            {
                id: "calendar",
                number: "Regalo #4",
                title: "Sorpresa Secreta",
                hint: "Ábrelo hasta el final… guardé algo muy especial para ti",
            },
        ],
    },

    // 3. Regalo #1: Tu Ramo de Aniversario (6 frases editables: 3 izquierda + 3 derecha)
    bouquet: {
        title: "Tu Ramo de Aniversario",
        subtitle: "Flores que nunca se marchitan con seis razones para celebrarnos",
        tagText: "Para ti, hoy y siempre ♥",
        dedications: [
            {
                label: "Tu sonrisa",
                text: "Escribe aquí una frase sobre lo que más te ilumina de su sonrisa.",
            },
            {
                label: "Tu compañía",
                text: "Escribe aquí por qué compartir tiempo juntos es tu momento favorito.",
            },
            {
                label: "Tu ternura",
                text: "Escribe aquí algo que agradeces de su forma de cuidar y escuchar.",
            },
            {
                label: "Nuestras risas",
                text: "Escribe aquí un recuerdo divertido o una broma que solo ustedes entienden.",
            },
            {
                label: "Tu apoyo",
                text: "Escribe aquí cómo te inspira y te acompaña en cada paso.",
            },
            {
                label: "Nuestro futuro",
                text: "Escribe aquí un deseo bonito para todo lo que les falta por vivir.",
            },
        ],
    },

    // 4. Regalo #2: Foto opcional, Música/Playlist y Vales
    memory: {
        // --- Banderas de visibilidad del Regalo #2 ---
        showPhoto: true, // Cambia a false para ocultar la tarjeta Polaroid y centrar el reproductor
        showPhotoUpload: true, // Cambia a false si usas una foto fija sin botón de subida
        showVouchers: true, // Cambia a false si quieres ocultar la sección de vales
        showAudioUpload: true, // Cambia a false si quieres ocultar el selector de audio local

        windowName: "recuerdos-y-vales.app",
        badge: "Regalo #2 · Recuerdos y Vales",
        title: "Nuestra Canción, Foto y Vales",
        subtitle: "Personaliza este espacio con tu foto favorita, tu playlist y vales románticos",
        distanceStripLeft: "♥ Nuestra historia",
        distanceStripRight: "♫ Recuerdos y detalles",

        // Configuración de Polaroid (solo se renderiza si showPhoto: true)
        polaroid: {
            defaultPhoto: "", // Opcional: coloca aquí el nombre de una imagen local (ej. 'foto.jpg')
            defaultCaption: "Construyendo juntos nuestra historia de amor...",
            uploadLabel: "Cambiar foto",
            resetLabel: "Restaurar ilustración",
            fallbackTitle: "Tu foto favorita aquí",
            fallbackSubtitle: 'Usa "Cambiar foto" para subir una imagen desde tu dispositivo',
        },

        // Reproductor de audio principal + Playlist opcional
        music: {
            playlistTitle: "NUESTRA PLAYLIST ♥",
            // Coloca tus archivos .mp3 dentro de MUSIC/ y agrégalos aquí:
            playlist: [
                // {
                //     title: "Nombre de la canción",
                //     artist: "Artista o nota romántica",
                //     src: "MUSIC/tu-cancion.mp3",
                // },
            ],
            eyebrow: "NUESTRA PLAYLIST ♥",
            title: "Nuestra Canción Especial",
            artist: "Agrega tus .mp3 en MUSIC/ o elige un archivo local",
            note: "Aquí puedes escribir una pequeña nota sobre por qué esta música les representa.",
            uploadLabel: "Elegir canción o audio (.mp3/.ogg/.wav)",
            resetLabel: "Restaurar melodía inicial",
            readyText: "Lista para reproducir ♥",
            fallbackHint: "Modo cajita musical romántica activo · También puedes cargar tu propia canción",
        },

        // Vales románticos coleccionables (totalmente editables)
        vouchers: {
            sectionTitle: "Vales Románticos Coleccionables",
            sectionSubtitle: "Toca cualquier vale para marcarlo como canjeado cuando quieras usarlo",
            items: [
                {
                    id: "pase-de-amor",
                    badge: "Pase de Amor",
                    icon: "💗",
                    title: "Tarde de Películas y Abrazos",
                    description:
                        "Válido por una tarde entera viendo tu película o serie favorita, con snacks y cero preocupaciones.",
                    validity: "Sin fecha de vencimiento · Uso inmediato",
                },
                {
                    id: "boleto-especial",
                    badge: "Boleto Especial",
                    icon: "🎟️",
                    title: "Cita Sorpresa",
                    description:
                        "Válido por una cita especial planeada pensando en ti: comida rica, postre y buena compañía.",
                    validity: "Canjeable cualquier día de la semana",
                },
                {
                    id: "vale-romantico",
                    badge: "Vale Romántico",
                    icon: "✨",
                    title: "Deseo Especial",
                    description:
                        "Válido por un deseo elegido por ti: un plan improvisado, tu antojo favorito o un detalle sorpresa.",
                    validity: "Hecho con amor al 1000%",
                },
            ],
        },
    },

    // 5. Regalo #3: Carta Desde Mi Corazón (edita estos párrafos con tu propia carta)
    letter: {
        date: "En nuestro aniversario",
        title: "Una Carta Desde Mi Corazón",
        greeting: "Mi amor:",
        salutation: "Mi amor:",
        paragraphs: [
            "Hoy quiero hacer una pausa en el ritmo de todos los días solo para agradecerte por existir y por compartir tu camino conmigo. Cada recuerdo que hemos creado juntos tiene un lugar muy especial en mi corazón.",
            "Gracias por tu paciencia, por tu risa contagiosa, por la forma en que iluminas los días sencillos y por hacerme sentir siempre en casa cuando estamos cerca.",
            "Aquí puedes agregar tus propios recuerdos favoritos, momentos especiales que hayan vivido, canciones que compartan o promesas para el futuro.",
            "Feliz aniversario. Gracias por todo lo que hemos construido hasta hoy y por todo lo bonito que aún nos espera por vivir juntos.",
        ],
        closing: "Con todo mi cariño, hoy y siempre,",
        signature: "Tu Nombre ♥",
    },

    // 6. Regalo #4: Sorpresa Secreta (Flores -> TE AMO en grande -> Calendario)
    calendar: {
        windowName: "sorpresa-secreta.app",
        badge: "Regalo #4 · Sorpresa Secreta",
        // Paso 1: Flores interactivas
        flowersTitle: "Primero, unas flores solo para ti…",
        flowersSubtitle: "Toca cada flor para descubrir lo que guarda, y luego continúa ♥",
        flowerMessages: [
            "Para iluminar tu día ❀",
            "Por cada momento juntos ♥",
            "Por todas nuestras sonrisas ✨",
        ],
        // Paso 2: TE AMO en grande
        bigLoveKicker: "Solo quería recordarte algo muy importante…",
        bigLoveText: "TE AMO",
        bigLoveSub: "Gracias por cada instante compartido y por hacer que cada día valga la pena.",
        bigLoveEchoes: [
            "Al 1000% ♥",
            "Hoy, mañana y siempre ♥",
            "Mi persona favorita ✨",
            "Por toda la eternidad ∞",
        ],
        // Paso 3: Calendario interactivo
        title: "¿Qué día guardamos para nuestra próxima cita especial?",
        subtitle: "Marca un día en el calendario para celebrarlo juntos ♥",
        selectedBadge: "♥ NUESTRA FECHA ESPECIAL ♥",
        emptyBadge: "CALENDARIO DE PROMESA",
        emptyDate: "Elige un día en el calendario",
        emptyHint: "Toca cualquier fecha para marcarla como nuestro día especial ♥",
        notePlaceholder: "Ej. Nuestra cena favorita, paseo y muchos abrazos...",
    },
};

/* ==========================================================================
   CONSTANTES DE ALMACENAMIENTO LOCAL
   ========================================================================== */

const STORAGE_KEYS = {
    theme: "anniversary_template_theme_v1",
    seenGifts: "anniversary_template_seen_gifts_v1",
    photo: "anniversary_template_polaroid_photo_v1",
    caption: "anniversary_template_polaroid_caption_v1",
    audioData: "anniversary_template_audio_data_v1",
    audioName: "anniversary_template_audio_name_v1",
    redeemedVouchers: "anniversary_template_redeemed_vouchers_v1",
    meetDate: "anniversary_template_meet_date_v1",
    meetNote: "anniversary_template_meet_note_v1",
};

const MAX_AUDIO_STORAGE_BYTES = 2.6 * 1024 * 1024;

/* ==========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================== */

const state = {
    currentView: "meter",
    meterValue: CONFIG.meter.initialValue,
    hasCelebratedMax: false,
    activePreset: CONFIG.theme.defaultPreset,
    activeColors: { ...CONFIG.theme.presets[CONFIG.theme.defaultPreset] },
    seenGifts: new Set(),
    redeemedVouchers: new Set(),
    surpriseStep: 1,
    bigLoveTapCount: 0,
    calendarYear: new Date().getFullYear(),
    calendarMonth: new Date().getMonth(),
    selectedMeetDate: null,
    currentTrackIndex: 0,
    usingCustomAudio: false,
    customAudioObjectUrl: null,
    audioAvailable: false,
    synthPlaying: false,
    synthTimer: null,
    synthStep: 0,
    synthAudioCtx: null,
};

/* ==========================================================================
   UTILIDADES DE STORAGE, COLORES Y FORMATO
   ========================================================================== */

function safeReadStorage(key, fallback = null) {
    try {
        const raw = window.localStorage.getItem(key);
        return raw !== null ? raw : fallback;
    } catch {
        return fallback;
    }
}

function safeWriteStorage(key, value) {
    try {
        window.localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}

function safeRemoveStorage(key) {
    try {
        window.localStorage.removeItem(key);
    } catch {
        // Sin acción si localStorage no está disponible
    }
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function hexToRgb(hex) {
    const clean = String(hex || "#ffffff")
        .replace("#", "")
        .trim();
    const full =
        clean.length === 3
            ? clean
                  .split("")
                  .map(c => c + c)
                  .join("")
            : clean.padEnd(6, "0").slice(0, 6);
    const num = parseInt(full, 16);
    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255,
    };
}

function rgbToHex({ r, g, b }) {
    const toHex = n =>
        Math.max(0, Math.min(255, Math.round(n)))
            .toString(16)
            .padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function mixHex(hexA, hexB, weightB = 0.5) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = Math.max(0, Math.min(1, weightB));
    return rgbToHex({
        r: a.r * (1 - w) + b.r * w,
        g: a.g * (1 - w) + b.g * w,
        b: a.b * (1 - w) + b.b * w,
    });
}

function hexToRgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function isDarkColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.54;
}

let toastTimer = null;
function showToast(message) {
    const toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("toast--visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
        toastEl.classList.remove("toast--visible");
    }, 3000);
}

/* ==========================================================================
   REFERENCIAS DOM
   ========================================================================== */

const dom = {
    themeBar: document.getElementById("theme-bar"),
    presetBtns: document.querySelectorAll(".preset-btn"),
    btnTogglePickers: document.getElementById("btn-toggle-pickers"),
    pickersDrawer: document.getElementById("theme-pickers-drawer"),
    btnResetTheme: document.getElementById("btn-reset-theme"),
    colorInputs: document.querySelectorAll("[data-color-key]"),

    views: document.querySelectorAll(".view"),
    floatingHearts: document.getElementById("floating-hearts"),
    celebrationLayer: document.getElementById("celebration-layer"),

    // Medidor
    meterKicker: document.getElementById("meter-kicker"),
    meterTitle: document.getElementById("meter-title"),
    meterSubtitle: document.getElementById("meter-subtitle"),
    meterPercent: document.getElementById("meter-percent"),
    meterChip: document.getElementById("meter-chip"),
    gaugeWrapper: document.getElementById("gauge-wrapper"),
    gaugeArc: document.getElementById("gauge-arc"),
    gaugeNeedle: document.getElementById("gauge-needle"),
    gaugeEternityLabel: document.getElementById("gauge-eternity-label"),
    loveSlider: document.getElementById("love-slider"),
    btnGoGifts: document.getElementById("btn-go-gifts"),
    btnGoGiftsText: document.getElementById("btn-go-gifts-text"),
    unlockHint: document.getElementById("unlock-hint"),

    // Hub
    hubTitle: document.getElementById("hub-title"),
    hubSubtitle: document.getElementById("hub-subtitle"),
    hubProgress: document.getElementById("hub-progress"),
    btnBackMeter: document.getElementById("btn-back-meter"),
    btnBackMeterText: document.getElementById("btn-back-meter-text"),
    giftCards: document.querySelectorAll(".gift-card"),

    // Ramo
    bouquetTitle: document.getElementById("bouquet-title"),
    bouquetSubtitle: document.getElementById("bouquet-subtitle"),
    bouquetTag: document.getElementById("bouquet-tag"),
    dedicationsLeft: document.getElementById("dedications-left"),
    dedicationsRight: document.getElementById("dedications-right"),

    // Regalo #2
    memoriesWindowName: document.getElementById("memories-window-name"),
    memoriesBadge: document.getElementById("memories-badge"),
    memoriesTitle: document.getElementById("memories-title"),
    memoriesSubtitle: document.getElementById("memories-subtitle"),
    memoriesTopGrid: document.getElementById("memories-top-grid"),
    polaroidStage: document.getElementById("polaroid-stage"),
    polaroidControls: document.getElementById("polaroid-controls"),
    polaroidImg: document.getElementById("polaroid-img"),
    polaroidFallback: document.getElementById("polaroid-fallback"),
    polaroidFallbackTitle: document.getElementById("polaroid-fallback-title"),
    polaroidFallbackSubtitle: document.getElementById("polaroid-fallback-subtitle"),
    polaroidCaption: document.getElementById("polaroid-caption"),
    photoInput: document.getElementById("photo-input"),
    photoUploadLabel: document.getElementById("photo-upload-label"),
    btnResetPhoto: document.getElementById("btn-reset-photo"),

    musicDistanceStrip: document.getElementById("music-distance-strip"),
    musicCard: document.getElementById("music-card"),
    musicEyebrow: document.getElementById("music-eyebrow"),
    musicTitle: document.getElementById("music-title"),
    musicArtist: document.getElementById("music-artist"),
    musicNote: document.getElementById("music-note"),
    musicStatus: document.getElementById("music-status"),
    btnPrevTrack: document.getElementById("btn-prev-track"),
    btnNextTrack: document.getElementById("btn-next-track"),
    btnPlayPause: document.getElementById("btn-play-pause"),
    iconPlay: document.getElementById("icon-play"),
    iconPause: document.getElementById("icon-pause"),
    audioProgress: document.getElementById("audio-progress"),
    audioCurrent: document.getElementById("audio-current"),
    audioDuration: document.getElementById("audio-duration"),
    playlistBox: document.getElementById("playlist-box"),
    playlistHeading: document.getElementById("playlist-heading"),
    playlistCount: document.getElementById("playlist-count"),
    playlistList: document.getElementById("playlist-list"),
    musicUploadRow: document.getElementById("music-upload-row"),
    audioInput: document.getElementById("audio-input"),
    audioUploadLabel: document.getElementById("audio-upload-label"),
    btnResetAudio: document.getElementById("btn-reset-audio"),
    audioElement: document.getElementById("audio-element"),

    vouchersSection: document.getElementById("vouchers-section"),
    vouchersTitle: document.getElementById("vouchers-title"),
    vouchersSubtitle: document.getElementById("vouchers-subtitle"),
    vouchersGrid: document.getElementById("vouchers-grid"),

    // Carta
    letterDate: document.getElementById("letter-date"),
    letterTitle: document.getElementById("letter-title"),
    letterSalutation: document.getElementById("letter-salutation"),
    letterParagraphs: document.getElementById("letter-paragraphs"),
    letterClosing: document.getElementById("letter-closing"),
    letterSignature: document.getElementById("letter-signature"),
    btnBackStart: document.getElementById("btn-back-start"),

    // Calendario y Sorpresa Secreta (Regalo #4)
    calendarWindowName: document.getElementById("calendar-window-name"),
    calendarBadge: document.getElementById("calendar-badge"),
    surpriseStepHeading: document.getElementById("surprise-step-heading"),
    surpriseFlowersSubtitle: document.getElementById("surprise-flowers-subtitle"),
    surpriseStepPills: document.querySelectorAll("[data-surprise-step]"),
    surpriseStages: document.querySelectorAll(".surprise-stage"),
    bloomFlowers: document.querySelectorAll(".bloom-flower"),
    btnToStep2: document.getElementById("btn-to-step-2"),
    bigLoveKicker: document.getElementById("big-love-kicker"),
    btnBigLove: document.getElementById("btn-big-love"),
    bigLoveText: document.getElementById("big-love-text"),
    bigLoveEcho: document.getElementById("big-love-echo"),
    bigLoveSub: document.getElementById("big-love-sub"),
    btnToStep3: document.getElementById("btn-to-step-3"),
    btnReplaySurprise: document.getElementById("btn-replay-surprise"),
    calendarTitle: document.getElementById("calendar-title"),
    calendarSubtitle: document.getElementById("calendar-subtitle"),
    calendarMonthLabel: document.getElementById("calendar-month-label"),
    calendarDays: document.getElementById("calendar-days"),
    btnCalPrev: document.getElementById("btn-cal-prev"),
    btnCalNext: document.getElementById("btn-cal-next"),
    btnCalToday: document.getElementById("btn-cal-today"),
    meetSummaryBadge: document.getElementById("meet-summary-badge"),
    meetSummaryDate: document.getElementById("meet-summary-date"),
    meetSummaryCountdown: document.getElementById("meet-summary-countdown"),
    meetNoteInput: document.getElementById("meet-note-input"),
    btnCopyMeet: document.getElementById("btn-copy-meet"),
    btnClearMeet: document.getElementById("btn-clear-meet"),

    // Ventana Style.css
    codeWindow: document.getElementById("code-window"),
    codeThemeName: document.getElementById("code-theme-name"),
    codeWindowContent: document.getElementById("code-window-content"),
};

/* ==========================================================================
   SISTEMA DE TEMAS Y BARRA "PERSONALIZAR COLORES"
   ========================================================================== */

function applyTheme(colors, presetKey = "custom", persist = true) {
    const root = document.documentElement;
    const surfaceSoft = mixHex(colors.surface, colors.accent, 0.08);
    const accentSoft = mixHex(colors.surface, colors.accent, 0.34);
    const track = mixHex(colors.surface, colors.accent, 0.2);
    const inkSecondary = mixHex(colors.ink, colors.surface, 0.28);
    const inkMuted = mixHex(colors.ink, colors.surface, 0.46);
    const onAccent = isDarkColor(colors.accentStrong) ? "#ffffff" : "#1f1f1f";
    const chromeBg = mixHex(colors.surface, colors.bgAlt, 0.32);
    const codeBg = isDarkColor(colors.bg) ? mixHex(colors.bg, "#000000", 0.25) : mixHex(colors.ink, "#181016", 0.38);

    const gift1 = mixHex(colors.surface, colors.accent, 0.26);
    const gift1Lid = mixHex(colors.surface, colors.accent, 0.4);
    const gift2 = mixHex(colors.surface, colors.bgAlt, 0.42);
    const gift2Lid = mixHex(colors.surface, colors.bgAlt, 0.56);
    const gift3 = mixHex(colors.surface, colors.accentStrong, 0.22);
    const gift3Lid = mixHex(colors.surface, colors.accentStrong, 0.34);
    const gift4 = mixHex(colors.surface, colors.accent, 0.18);
    const gift4Lid = mixHex(colors.surface, colors.bgAlt, 0.48);

    root.style.setProperty("--theme-bg", colors.bg);
    root.style.setProperty("--theme-bg-alt", colors.bgAlt);
    root.style.setProperty("--theme-surface", colors.surface);
    root.style.setProperty("--theme-surface-soft", surfaceSoft);
    root.style.setProperty("--theme-accent", colors.accent);
    root.style.setProperty("--theme-accent-strong", colors.accentStrong);
    root.style.setProperty("--theme-accent-soft", accentSoft);
    root.style.setProperty("--theme-ink", colors.ink);
    root.style.setProperty("--theme-ink-secondary", inkSecondary);
    root.style.setProperty("--theme-ink-muted", inkMuted);
    root.style.setProperty("--theme-on-accent", onAccent);

    root.style.setProperty("--theme-border", hexToRgba(colors.accentStrong, 0.22));
    root.style.setProperty("--theme-border-strong", hexToRgba(colors.accentStrong, 0.4));
    root.style.setProperty("--theme-track", track);
    root.style.setProperty("--theme-shadow", hexToRgba(colors.ink, 0.14));
    root.style.setProperty("--theme-shadow-strong", hexToRgba(colors.accentStrong, 0.28));
    root.style.setProperty("--theme-bar-bg", hexToRgba(colors.surface, 0.9));
    root.style.setProperty("--theme-chrome-bg", chromeBg);
    root.style.setProperty("--theme-code-bg", codeBg);
    root.style.setProperty("--theme-code-text", mixHex(colors.surface, "#ffffff", 0.4));

    root.style.setProperty("--theme-gift-1", gift1);
    root.style.setProperty("--theme-gift-1-lid", gift1Lid);
    root.style.setProperty("--theme-gift-2", gift2);
    root.style.setProperty("--theme-gift-2-lid", gift2Lid);
    root.style.setProperty("--theme-gift-3", gift3);
    root.style.setProperty("--theme-gift-3-lid", gift3Lid);
    root.style.setProperty("--theme-gift-4", gift4);
    root.style.setProperty("--theme-gift-4-lid", gift4Lid);

    state.activePreset = presetKey;
    state.activeColors = { ...colors };

    dom.presetBtns.forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.preset === presetKey);
    });

    dom.colorInputs.forEach(input => {
        const key = input.dataset.colorKey;
        if (key && colors[key]) {
            input.value = colors[key];
        }
    });

    updateCodeWindow();

    if (persist) {
        safeWriteStorage(STORAGE_KEYS.theme, JSON.stringify({ preset: presetKey, colors: state.activeColors }));
    }
}

function initThemeSystem() {
    let initialPreset = CONFIG.theme.defaultPreset;
    let initialColors = { ...CONFIG.theme.presets[initialPreset] };

    if (CONFIG.modules.showColorBar) {
        const saved = safeReadStorage(STORAGE_KEYS.theme);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed && parsed.colors && parsed.colors.bg && parsed.colors.accent) {
                    initialPreset = parsed.preset || "custom";
                    initialColors = { ...initialColors, ...parsed.colors };
                }
            } catch {
                // Usar tema por defecto si hay error
            }
        }
    }

    applyTheme(initialColors, initialPreset, false);

    if (!CONFIG.modules.showColorBar) {
        dom.themeBar?.remove();
        return;
    }

    dom.presetBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const presetKey = btn.dataset.preset;
            const preset = CONFIG.theme.presets[presetKey];
            if (!preset) return;
            applyTheme(preset, presetKey, true);
            showToast(`Paleta "${preset.name}" aplicada ♥`);
        });
    });

    dom.btnTogglePickers?.addEventListener("click", () => {
        if (!dom.pickersDrawer) return;
        const isHidden = dom.pickersDrawer.hidden;
        dom.pickersDrawer.hidden = !isHidden;
        dom.btnTogglePickers.setAttribute("aria-expanded", String(isHidden));
    });

    dom.colorInputs.forEach(input => {
        input.addEventListener("input", event => {
            const key = event.target.dataset.colorKey;
            if (!key) return;
            const nextColors = {
                ...state.activeColors,
                name: "Personalizado",
                [key]: event.target.value,
            };
            applyTheme(nextColors, "custom", true);
        });
    });

    dom.btnResetTheme?.addEventListener("click", () => {
        safeRemoveStorage(STORAGE_KEYS.theme);
        const defKey = CONFIG.theme.defaultPreset;
        const defPreset = CONFIG.theme.presets[defKey];
        applyTheme(defPreset, defKey, false);
        showToast(`Colores restablecidos a "${defPreset.name}" ♥`);
    });
}

/* ==========================================================================
   VENTANA INFERIOR OPCIONAL TIPO Style.css
   ========================================================================== */

function initCodeWindow() {
    if (!CONFIG.modules.showCodeWindow) {
        dom.codeWindow?.remove();
        return;
    }
    updateCodeWindow();
}

function updateCodeWindow() {
    if (!CONFIG.modules.showCodeWindow || !dom.codeWindowContent) return;

    const presetLabel = CONFIG.theme.presets[state.activePreset]?.name || "Personalizado";
    if (dom.codeThemeName) {
        dom.codeThemeName.textContent = presetLabel;
    }

    const c = state.activeColors;
    const lines = [
        "/* Paleta activa en tiempo real · Plantilla de Aniversario */",
        ":root {",
        `  --tema: "${presetLabel}";`,
        `  --nivel-de-amor: "1000%";`,
        `  --fondo: ${c.bg};`,
        `  --superficie: ${c.surface};`,
        `  --acento: ${c.accent};`,
        `  --acento-fuerte: ${c.accentStrong};`,
        `  --texto: ${c.ink};`,
        "}",
    ];

    dom.codeWindowContent.textContent = lines.join("\n");
}

/* ==========================================================================
   CORAZONES FLOTANTES Y CELEBRACIÓN
   ========================================================================== */

function initFloatingHearts() {
    if (!CONFIG.modules.showFloatingHearts) {
        dom.floatingHearts?.remove();
        return;
    }
    if (!dom.floatingHearts) return;

    const symbols = ["♥", "♡", "❥", "✦"];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 16; i += 1) {
        const span = document.createElement("span");
        span.className = "floating-heart";
        span.textContent = symbols[i % symbols.length];

        const left = (i * 6.3 + Math.random() * 4) % 98;
        const size = 12 + Math.random() * 14;
        const duration = 12 + Math.random() * 11;
        const delay = -Math.random() * duration;
        const drift = `${(Math.random() - 0.5) * 70}px`;
        const opacity = (0.14 + Math.random() * 0.16).toFixed(2);

        span.style.left = `${left}%`;
        span.style.fontSize = `${size}px`;
        span.style.animationDuration = `${duration}s`;
        span.style.animationDelay = `${delay}s`;
        span.style.setProperty("--heart-drift", drift);
        span.style.setProperty("--heart-opacity", opacity);

        fragment.appendChild(span);
    }
    dom.floatingHearts.appendChild(fragment);
}

function triggerHeartBurst(originEl) {
    if (!dom.celebrationLayer || !originEl) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const c = state.activeColors;
    const colors = [c.accent, c.accentStrong, mixHex(c.accent, "#ffffff", 0.35)];

    for (let i = 0; i < 18; i += 1) {
        const heart = document.createElement("span");
        heart.className = "burst-heart";
        heart.textContent = i % 3 === 0 ? "✦" : "♥";
        heart.style.left = `${cx}px`;
        heart.style.top = `${cy}px`;
        heart.style.color = colors[i % colors.length];

        const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
        const distance = 65 + Math.random() * 95;
        heart.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        heart.style.setProperty("--dy", `${Math.sin(angle) * distance - 24}px`);
        heart.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 70)}deg`);

        dom.celebrationLayer.appendChild(heart);
        window.setTimeout(() => heart.remove(), 1200);
    }
}

/* ==========================================================================
   NAVEGACIÓN ENTRE VISTAS
   ========================================================================== */

function showView(viewName) {
    state.currentView = viewName;

    dom.views.forEach(section => {
        const isTarget = section.dataset.view === viewName;
        section.hidden = !isTarget;
        section.classList.toggle("view--active", isTarget);
    });

    if (["bouquet", "memories", "letter", "calendar"].includes(viewName)) {
        markGiftSeen(viewName);
    }

    if (viewName === "calendar") {
        setSurpriseStep(1, false);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   VISTA 1: MEDIDOR DE AMOR
   ========================================================================== */

let gaugeArcLength = 390;

function initMeter() {
    dom.meterKicker.textContent = CONFIG.meter.kicker;
    dom.gaugeEternityLabel.textContent = CONFIG.meter.eternityLabel;
    dom.btnGoGiftsText.textContent = CONFIG.meter.buttonText;
    dom.loveSlider.max = String(CONFIG.meter.maxValue);
    dom.loveSlider.value = String(CONFIG.meter.initialValue);

    if (typeof dom.gaugeArc.getTotalLength === "function") {
        gaugeArcLength = dom.gaugeArc.getTotalLength();
    }
    dom.gaugeArc.style.strokeDasharray = `${gaugeArcLength}`;

    updateMeter(CONFIG.meter.initialValue, false);

    dom.loveSlider.addEventListener("input", event => {
        updateMeter(Number(event.target.value), true);
    });

    dom.btnGoGifts.addEventListener("click", () => {
        if (state.meterValue >= CONFIG.meter.maxValue) {
            showView("hub");
        }
    });
}

function updateMeter(rawValue, allowCelebration = true) {
    const max = CONFIG.meter.maxValue;
    const value = Math.max(0, Math.min(max, Math.round(rawValue)));
    state.meterValue = value;

    const ratio = value / max;
    const pct = ratio * 100;

    dom.loveSlider.value = String(value);
    dom.loveSlider.setAttribute("aria-valuenow", String(value));
    dom.loveSlider.style.setProperty("--slider-pct", `${pct}%`);

    const dashOffset = gaugeArcLength * (1 - ratio);
    dom.gaugeArc.style.strokeDashoffset = `${dashOffset}`;

    const angle = -90 + ratio * 180;
    dom.gaugeNeedle.setAttribute("transform", `rotate(${angle.toFixed(2)} 180 184)`);
    dom.meterPercent.textContent = `${value}%`;

    let stageConfig;
    if (value < 300) {
        stageConfig = CONFIG.meter.states.low;
    } else if (value < max) {
        stageConfig = CONFIG.meter.states.mid;
    } else {
        stageConfig = CONFIG.meter.states.max;
    }

    dom.meterTitle.textContent = stageConfig.title;
    dom.meterSubtitle.textContent = stageConfig.subtitle;
    dom.meterChip.textContent = stageConfig.chip;

    const isMax = value >= max;
    dom.gaugeWrapper.classList.toggle("gauge-wrapper--max", isMax);
    dom.btnGoGifts.disabled = !isMax;
    dom.unlockHint.textContent = isMax ? CONFIG.meter.unlockedHint : CONFIG.meter.unlockHint;

    if (isMax && allowCelebration && !state.hasCelebratedMax) {
        state.hasCelebratedMax = true;
        dom.btnGoGifts.classList.add("btn--unlocked");
        triggerHeartBurst(dom.btnGoGifts);
        window.setTimeout(() => dom.btnGoGifts.classList.remove("btn--unlocked"), 650);
    } else if (!isMax) {
        state.hasCelebratedMax = false;
    }
}

/* ==========================================================================
   VISTA 2: HUB DE REGALOS
   ========================================================================== */

function initHub() {
    dom.hubTitle.textContent = CONFIG.hub.title;
    dom.hubSubtitle.textContent = CONFIG.hub.subtitle;
    dom.btnBackMeterText.textContent = CONFIG.hub.backButtonText;

    CONFIG.hub.gifts.forEach(gift => {
        const card = document.getElementById(`gift-card-${gift.id}`);
        const titleEl = document.getElementById(`gift-title-${gift.id}`);
        const hintEl = document.getElementById(`gift-hint-${gift.id}`);
        if (card) {
            const numberEl = card.querySelector(".gift-number");
            if (numberEl) numberEl.textContent = gift.number;
        }
        if (titleEl) titleEl.textContent = gift.title;
        if (hintEl) hintEl.textContent = gift.hint;
    });

    const savedSeen = safeReadStorage(STORAGE_KEYS.seenGifts);
    if (savedSeen) {
        try {
            const parsed = JSON.parse(savedSeen);
            if (Array.isArray(parsed)) {
                parsed.forEach(id => state.seenGifts.add(id));
            }
        } catch {
            // Ignorar datos inválidos
        }
    }
    renderSeenGifts();

    dom.giftCards.forEach(card => {
        card.addEventListener("click", () => {
            const giftId = card.dataset.gift;
            if (giftId) showView(giftId);
        });
    });

    dom.btnBackMeter.addEventListener("click", () => {
        updateMeter(CONFIG.meter.maxValue, false);
        showView("meter");
    });
}

function markGiftSeen(giftId) {
    if (!state.seenGifts.has(giftId)) {
        state.seenGifts.add(giftId);
        safeWriteStorage(STORAGE_KEYS.seenGifts, JSON.stringify([...state.seenGifts]));
    }
    renderSeenGifts();
}

function renderSeenGifts() {
    const total = CONFIG.hub.gifts.length;
    const seenCount = state.seenGifts.size;

    dom.hubProgress.textContent =
        seenCount === total ? "¡Todos los regalos descubiertos! ♥" : `${seenCount} de ${total} regalos descubiertos`;

    dom.giftCards.forEach(card => {
        const giftId = card.dataset.gift;
        const isSeen = state.seenGifts.has(giftId);
        card.classList.toggle("is-seen", isSeen);
        const actionLabel = card.querySelector(".gift-action");
        if (actionLabel) {
            actionLabel.textContent = isSeen ? "Volver a abrir" : "Abrir regalo";
        }
    });
}

/* ==========================================================================
   VISTA 3: REGALO #1 — RAMO DE ANIVERSARIO
   ========================================================================== */

function initBouquet() {
    dom.bouquetTitle.textContent = CONFIG.bouquet.title;
    dom.bouquetSubtitle.textContent = CONFIG.bouquet.subtitle;
    dom.bouquetTag.textContent = CONFIG.bouquet.tagText;

    dom.dedicationsLeft.innerHTML = "";
    dom.dedicationsRight.innerHTML = "";

    CONFIG.bouquet.dedications.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "dedication-card";

        const label = document.createElement("span");
        label.className = "dedication-card__label";
        label.textContent = `♥ ${item.label}`;

        const text = document.createElement("p");
        text.className = "dedication-card__text";
        text.textContent = item.text;

        card.append(label, text);

        if (index < 3) {
            dom.dedicationsLeft.appendChild(card);
        } else {
            dom.dedicationsRight.appendChild(card);
        }
    });
}

/* ==========================================================================
   VISTA 4: REGALO #2 — POLAROID OPCIONAL, MÚSICA Y VALES
   ========================================================================== */

function initMemorySection() {
    const mem = CONFIG.memory;

    if (dom.memoriesWindowName) dom.memoriesWindowName.textContent = mem.windowName;
    if (dom.memoriesBadge) dom.memoriesBadge.textContent = mem.badge;
    dom.memoriesTitle.textContent = mem.title;
    dom.memoriesSubtitle.textContent = mem.subtitle;

    if (dom.musicDistanceStrip) {
        dom.musicDistanceStrip.innerHTML = "";
        const leftSpan = document.createElement("span");
        leftSpan.textContent = mem.distanceStripLeft;
        const rightSpan = document.createElement("span");
        rightSpan.textContent = mem.distanceStripRight;
        dom.musicDistanceStrip.append(leftSpan, rightSpan);
    }

    if (!mem.showPhoto) {
        dom.polaroidStage?.remove();
        dom.memoriesTopGrid?.classList.add("memories-top-grid--solo");
    } else {
        dom.memoriesTopGrid?.classList.remove("memories-top-grid--solo");
        initPolaroid();
    }

    initMusicPlayer();
    initVouchers();
}

function initPolaroid() {
    const pol = CONFIG.memory.polaroid;
    if (!dom.polaroidStage) return;

    dom.polaroidFallbackTitle.textContent = pol.fallbackTitle;
    dom.polaroidFallbackSubtitle.textContent = pol.fallbackSubtitle;

    const savedCaption = safeReadStorage(STORAGE_KEYS.caption);
    dom.polaroidCaption.value = savedCaption !== null ? savedCaption : pol.defaultCaption;
    dom.polaroidCaption.addEventListener("input", event => {
        safeWriteStorage(STORAGE_KEYS.caption, event.target.value);
    });

    const savedPhoto = safeReadStorage(STORAGE_KEYS.photo);
    if (savedPhoto) {
        applyPolaroidPhoto(savedPhoto, true);
    } else if (pol.defaultPhoto) {
        applyPolaroidPhoto(pol.defaultPhoto, false);
    } else {
        showPolaroidFallback();
    }

    dom.polaroidImg.addEventListener("error", showPolaroidFallback);

    if (!CONFIG.memory.showPhotoUpload) {
        dom.polaroidControls?.remove();
        return;
    }

    dom.photoUploadLabel.textContent = pol.uploadLabel;
    dom.btnResetPhoto.textContent = pol.resetLabel;

    dom.photoInput?.addEventListener("change", event => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            showToast("Por favor elige un archivo de imagen válido.");
            return;
        }

        compressImageFile(file)
            .then(dataUrl => {
                applyPolaroidPhoto(dataUrl, true);
                const saved = safeWriteStorage(STORAGE_KEYS.photo, dataUrl);
                showToast(saved ? "Foto guardada en tu Polaroid ♥" : "Foto cargada para esta sesión.");
            })
            .catch(() => {
                showToast("No se pudo leer la imagen seleccionada.");
            });

        event.target.value = "";
    });

    dom.btnResetPhoto?.addEventListener("click", () => {
        safeRemoveStorage(STORAGE_KEYS.photo);
        if (pol.defaultPhoto) {
            applyPolaroidPhoto(pol.defaultPhoto, false);
        } else {
            showPolaroidFallback();
        }
        showToast("Se restauró la ilustración original.");
    });
}

function applyPolaroidPhoto(src, isCustom) {
    if (!dom.polaroidImg || !dom.polaroidFallback) return;
    dom.polaroidImg.src = src;
    dom.polaroidImg.hidden = false;
    dom.polaroidFallback.hidden = true;
    if (dom.btnResetPhoto) {
        dom.btnResetPhoto.hidden = !isCustom;
    }
}

function showPolaroidFallback() {
    if (!dom.polaroidImg || !dom.polaroidFallback) return;
    dom.polaroidImg.removeAttribute("src");
    dom.polaroidImg.hidden = true;
    dom.polaroidFallback.hidden = false;
    if (dom.btnResetPhoto) {
        dom.btnResetPhoto.hidden = true;
    }
}

function compressImageFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
            const img = new Image();
            img.onerror = reject;
            img.onload = () => {
                const maxSide = 960;
                let { width, height } = img;
                if (width > maxSide || height > maxSide) {
                    if (width >= height) {
                        height = Math.round((height * maxSide) / width);
                        width = maxSide;
                    } else {
                        width = Math.round((width * maxSide) / height);
                        height = maxSide;
                    }
                }
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL("image/jpeg", 0.84));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

/* ==========================================================================
   REPRODUCTOR DE AUDIO (HTML5 AUDIO + PLAYLIST + FALLBACK CAJITA MUSICAL)
   ========================================================================== */

function getPlaylistTracks() {
    const list = CONFIG.memory.music.playlist;
    if (Array.isArray(list) && list.length > 0) return list;
    return [];
}

function renderPlaylist() {
    const tracks = getPlaylistTracks();
    if (!dom.playlistBox || !dom.playlistList) return;

    if (tracks.length === 0) {
        dom.playlistBox.hidden = true;
        return;
    }

    dom.playlistBox.hidden = false;
    if (dom.playlistHeading) {
        dom.playlistHeading.textContent = CONFIG.memory.music.playlistTitle || "NUESTRA PLAYLIST ♥";
    }
    if (dom.playlistCount) {
        dom.playlistCount.textContent = state.usingCustomAudio
            ? "Audio local"
            : `${state.currentTrackIndex + 1} / ${tracks.length}`;
    }

    dom.playlistList.innerHTML = "";
    tracks.forEach((track, idx) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = !state.usingCustomAudio && idx === state.currentTrackIndex;
        btn.className = `playlist-item${isActive ? " is-active" : ""}`;
        btn.setAttribute("aria-current", isActive ? "true" : "false");

        const indexEl = document.createElement("span");
        indexEl.className = "playlist-item__index";
        indexEl.textContent = isActive ? "♫" : String(idx + 1);

        const info = document.createElement("span");
        info.className = "playlist-item__info";

        const titleEl = document.createElement("span");
        titleEl.className = "playlist-item__title";
        titleEl.textContent = track.title;

        const artistEl = document.createElement("span");
        artistEl.className = "playlist-item__artist";
        artistEl.textContent = track.artist;

        info.append(titleEl, artistEl);
        btn.append(indexEl, info);

        if (isActive) {
            const badge = document.createElement("span");
            badge.className = "playlist-item__badge";
            badge.textContent = dom.audioElement && !dom.audioElement.paused ? "Sonando" : "Actual";
            btn.appendChild(badge);
        }

        btn.addEventListener("click", () => {
            selectPlaylistTrack(idx, true);
        });

        li.appendChild(btn);
        dom.playlistList.appendChild(li);
    });
}

function selectPlaylistTrack(index, autoPlay = false) {
    const tracks = getPlaylistTracks();
    if (tracks.length === 0) {
        enableSynthFallbackMode();
        return;
    }

    const safeIndex = ((index % tracks.length) + tracks.length) % tracks.length;
    state.currentTrackIndex = safeIndex;
    state.usingCustomAudio = false;

    const track = tracks[safeIndex];
    loadAudioSource(encodeURI(track.src), track.title, track.artist, false);
    renderPlaylist();

    if (autoPlay) {
        dom.audioElement.play().catch(() => {
            showToast("Toca play para escuchar esta canción ♥");
        });
    }
}

function initMusicPlayer() {
    const music = CONFIG.memory.music;
    const tracks = getPlaylistTracks();

    if (dom.musicEyebrow) dom.musicEyebrow.textContent = music.eyebrow;
    dom.musicTitle.textContent = music.title;
    dom.musicArtist.textContent = music.artist;
    if (dom.musicNote) dom.musicNote.textContent = music.note;

    if (!CONFIG.memory.showAudioUpload) {
        dom.musicUploadRow?.remove();
    } else {
        dom.audioUploadLabel.textContent = music.uploadLabel;
        dom.btnResetAudio.textContent = music.resetLabel;
    }

    const savedAudioData = safeReadStorage(STORAGE_KEYS.audioData);
    const savedAudioName = safeReadStorage(STORAGE_KEYS.audioName);

    if (savedAudioData) {
        state.usingCustomAudio = true;
        loadAudioSource(savedAudioData, savedAudioName || music.title, "Audio personalizado", true);
        renderPlaylist();
    } else if (tracks.length > 0) {
        selectPlaylistTrack(0, false);
    } else {
        enableSynthFallbackMode();
        renderPlaylist();
    }

    dom.audioElement.addEventListener("loadedmetadata", () => {
        state.audioAvailable = true;
        dom.audioDuration.textContent = formatTime(dom.audioElement.duration);
        dom.musicStatus.textContent = music.readyText;
    });

    dom.audioElement.addEventListener("timeupdate", () => {
        if (!state.audioAvailable) return;
        const { currentTime, duration } = dom.audioElement;
        dom.audioCurrent.textContent = formatTime(currentTime);
        if (Number.isFinite(duration) && duration > 0) {
            const pct = (currentTime / duration) * 100;
            dom.audioProgress.value = String(pct);
            dom.audioProgress.style.setProperty("--audio-pct", `${pct}%`);
        }
    });

    dom.audioElement.addEventListener("play", () => {
        setPlayingUI(true);
        dom.musicStatus.textContent = `Reproduciendo · ${dom.musicTitle.textContent} ♥`;
        renderPlaylist();
    });

    dom.audioElement.addEventListener("pause", () => {
        if (!state.synthPlaying) setPlayingUI(false);
        renderPlaylist();
    });

    dom.audioElement.addEventListener("ended", () => {
        const list = getPlaylistTracks();
        if (!state.usingCustomAudio && list.length > 1) {
            selectPlaylistTrack(state.currentTrackIndex + 1, true);
            return;
        }
        setPlayingUI(false);
        dom.audioProgress.value = "0";
        dom.audioProgress.style.setProperty("--audio-pct", "0%");
        dom.audioCurrent.textContent = "0:00";
        dom.musicStatus.textContent = "Canción terminada · Toca play para repetirla ♥";
        renderPlaylist();
    });

    dom.audioElement.addEventListener("error", () => {
        enableSynthFallbackMode();
    });

    dom.btnPlayPause.addEventListener("click", togglePlayback);

    dom.btnPrevTrack?.addEventListener("click", () => {
        if (getPlaylistTracks().length === 0) return;
        selectPlaylistTrack(state.currentTrackIndex - 1, true);
    });

    dom.btnNextTrack?.addEventListener("click", () => {
        if (getPlaylistTracks().length === 0) return;
        selectPlaylistTrack(state.currentTrackIndex + 1, true);
    });

    dom.audioProgress.addEventListener("input", event => {
        const pct = Number(event.target.value);
        dom.audioProgress.style.setProperty("--audio-pct", `${pct}%`);

        if (state.audioAvailable && Number.isFinite(dom.audioElement.duration)) {
            const targetTime = (pct / 100) * dom.audioElement.duration;
            dom.audioElement.currentTime = targetTime;
            dom.audioCurrent.textContent = formatTime(targetTime);
        }
    });

    if (!CONFIG.memory.showAudioUpload) return;

    dom.audioInput?.addEventListener("change", event => {
        const file = event.target.files?.[0];
        if (!file) return;

        stopSynthMelody();
        dom.audioElement.pause();

        const cleanTitle = file.name.replace(/\.[^/.]+$/, "");

        if (state.customAudioObjectUrl) {
            URL.revokeObjectURL(state.customAudioObjectUrl);
            state.customAudioObjectUrl = null;
        }

        if (file.size <= MAX_AUDIO_STORAGE_BYTES) {
            const reader = new FileReader();
            reader.onload = () => {
                const dataUrl = reader.result;
                const saved = safeWriteStorage(STORAGE_KEYS.audioData, dataUrl);
                state.usingCustomAudio = true;
                if (saved) {
                    safeWriteStorage(STORAGE_KEYS.audioName, cleanTitle);
                    loadAudioSource(dataUrl, cleanTitle, "Audio guardado en el navegador", true);
                    showToast("Audio guardado en el reproductor ♥");
                } else {
                    const objectUrl = URL.createObjectURL(file);
                    state.customAudioObjectUrl = objectUrl;
                    loadAudioSource(objectUrl, cleanTitle, "Audio cargado para esta sesión", true);
                    showToast("Audio listo para esta sesión ♥");
                }
                renderPlaylist();
            };
            reader.onerror = () => showToast("No se pudo cargar el archivo de audio.");
            reader.readAsDataURL(file);
        } else {
            const objectUrl = URL.createObjectURL(file);
            state.customAudioObjectUrl = objectUrl;
            safeRemoveStorage(STORAGE_KEYS.audioData);
            safeRemoveStorage(STORAGE_KEYS.audioName);
            state.usingCustomAudio = true;
            loadAudioSource(objectUrl, cleanTitle, "Audio cargado para esta sesión", true);
            renderPlaylist();
            showToast("Audio cargado para esta sesión (supera el límite de localStorage).");
        }

        event.target.value = "";
    });

    dom.btnResetAudio?.addEventListener("click", () => {
        stopSynthMelody();
        dom.audioElement.pause();
        safeRemoveStorage(STORAGE_KEYS.audioData);
        safeRemoveStorage(STORAGE_KEYS.audioName);
        state.usingCustomAudio = false;

        if (state.customAudioObjectUrl) {
            URL.revokeObjectURL(state.customAudioObjectUrl);
            state.customAudioObjectUrl = null;
        }

        if (getPlaylistTracks().length > 0) {
            selectPlaylistTrack(0, false);
        } else {
            dom.musicTitle.textContent = music.title;
            dom.musicArtist.textContent = music.artist;
            if (dom.btnResetAudio) dom.btnResetAudio.hidden = true;
            enableSynthFallbackMode();
            renderPlaylist();
        }
        showToast("Se restauró la melodía inicial ♥");
    });
}

function loadAudioSource(src, title, artist, isCustom) {
    stopSynthMelody();
    state.audioAvailable = false;

    dom.musicTitle.textContent = title || CONFIG.memory.music.title;
    dom.musicArtist.textContent = artist || CONFIG.memory.music.artist;
    if (dom.btnResetAudio) {
        dom.btnResetAudio.hidden = !isCustom;
    }
    dom.audioProgress.value = "0";
    dom.audioProgress.style.setProperty("--audio-pct", "0%");
    dom.audioCurrent.textContent = "0:00";
    dom.audioDuration.textContent = "0:00";
    setPlayingUI(false);

    dom.audioElement.src = src;
    dom.audioElement.load();
}

function enableSynthFallbackMode() {
    state.audioAvailable = false;
    setPlayingUI(false);
    dom.audioCurrent.textContent = "0:00";
    dom.audioDuration.textContent = "0:16";
    dom.musicStatus.textContent = CONFIG.memory.music.fallbackHint;
}

function togglePlayback() {
    if (state.audioAvailable) {
        if (dom.audioElement.paused) {
            dom.audioElement.play().catch(() => {
                showToast("Toca de nuevo para iniciar la reproducción.");
            });
        } else {
            dom.audioElement.pause();
            dom.musicStatus.textContent = "En pausa ♥";
        }
        return;
    }

    if (state.synthPlaying) {
        stopSynthMelody();
        dom.musicStatus.textContent = CONFIG.memory.music.fallbackHint;
    } else {
        startSynthMelody();
    }
}

function startSynthMelody() {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) {
        showToast("Selecciona un archivo .mp3/.ogg/.wav para reproducir tu canción.");
        return;
    }

    if (!state.synthAudioCtx) {
        state.synthAudioCtx = new AudioContextCtor();
    }
    if (state.synthAudioCtx.state === "suspended") {
        state.synthAudioCtx.resume().catch(() => {});
    }

    const melody = [
        523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46, 523.25, 659.25, 783.99, 1046.5, 987.77, 880.0,
        783.99, 659.25,
    ];

    state.synthPlaying = true;
    state.synthStep = 0;
    setPlayingUI(true);
    dom.musicStatus.textContent = "Sonando melodía romántica de cajita musical ♥";

    const playNote = () => {
        if (!state.synthPlaying) return;
        const freq = melody[state.synthStep % melody.length];
        const now = state.synthAudioCtx.currentTime;

        const osc = state.synthAudioCtx.createOscillator();
        const gain = state.synthAudioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.1, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);

        osc.connect(gain);
        gain.connect(state.synthAudioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.9);

        state.synthStep += 1;
        const pct = ((state.synthStep % melody.length) / melody.length) * 100;
        dom.audioProgress.value = String(pct);
        dom.audioProgress.style.setProperty("--audio-pct", `${pct}%`);
        dom.audioCurrent.textContent = formatTime(state.synthStep % melody.length);
    };

    playNote();
    state.synthTimer = window.setInterval(playNote, 620);
}

function stopSynthMelody() {
    state.synthPlaying = false;
    if (state.synthTimer) {
        window.clearInterval(state.synthTimer);
        state.synthTimer = null;
    }
    setPlayingUI(false);
}

function setPlayingUI(isPlaying) {
    dom.musicCard.classList.toggle("is-playing", isPlaying);
    dom.iconPlay.hidden = isPlaying;
    dom.iconPause.hidden = !isPlaying;
    dom.btnPlayPause.setAttribute("aria-label", isPlaying ? "Pausar canción" : "Reproducir canción");
}

/* ==========================================================================
   VALES ROMÁNTICOS COLECCIONABLES
   ========================================================================== */

function initVouchers() {
    if (!CONFIG.memory.showVouchers) {
        dom.vouchersSection?.remove();
        return;
    }

    const vConfig = CONFIG.memory.vouchers;
    dom.vouchersTitle.textContent = vConfig.sectionTitle;
    dom.vouchersSubtitle.textContent = vConfig.sectionSubtitle;

    const saved = safeReadStorage(STORAGE_KEYS.redeemedVouchers);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                parsed.forEach(id => state.redeemedVouchers.add(id));
            }
        } catch {
            // Ignorar datos inválidos
        }
    }

    renderVouchers();
}

function renderVouchers() {
    if (!dom.vouchersGrid) return;
    dom.vouchersGrid.innerHTML = "";

    CONFIG.memory.vouchers.items.forEach(voucher => {
        const isRedeemed = state.redeemedVouchers.has(voucher.id);

        const card = document.createElement("article");
        card.className = `voucher-card${isRedeemed ? " is-redeemed" : ""}`;

        const stamp = document.createElement("span");
        stamp.className = "voucher-stamp";
        stamp.textContent = "CANJEADO";

        const top = document.createElement("div");
        top.className = "voucher-card__top";

        const chip = document.createElement("span");
        chip.className = "voucher-chip";
        chip.textContent = voucher.badge;

        const icon = document.createElement("span");
        icon.className = "voucher-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = voucher.icon;

        top.append(chip, icon);

        const title = document.createElement("h3");
        title.className = "voucher-title";
        title.textContent = voucher.title;

        const desc = document.createElement("p");
        desc.className = "voucher-desc";
        desc.textContent = voucher.description;

        const validity = document.createElement("p");
        validity.className = "voucher-validity";
        validity.textContent = voucher.validity;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "voucher-btn";
        btn.textContent = isRedeemed ? "✓ Canjeado (tocar para desmarcar)" : "Marcar como Canjeado";
        btn.setAttribute("aria-pressed", String(isRedeemed));

        btn.addEventListener("click", () => {
            if (state.redeemedVouchers.has(voucher.id)) {
                state.redeemedVouchers.delete(voucher.id);
                showToast(`"${voucher.title}" vuelve a estar disponible ♥`);
            } else {
                state.redeemedVouchers.add(voucher.id);
                triggerHeartBurst(btn);
                showToast(`¡"${voucher.title}" marcado como canjeado! ♥`);
            }
            safeWriteStorage(STORAGE_KEYS.redeemedVouchers, JSON.stringify([...state.redeemedVouchers]));
            renderVouchers();
        });

        card.append(stamp, top, title, desc, validity, btn);
        dom.vouchersGrid.appendChild(card);
    });
}

/* ==========================================================================
   VISTA 5: REGALO #3 — CARTA DESDE MI CORAZÓN
   ========================================================================== */

function initLetter() {
    dom.letterDate.textContent = CONFIG.letter.date;
    dom.letterTitle.textContent = CONFIG.letter.title;
    dom.letterSalutation.textContent = CONFIG.letter.greeting || CONFIG.letter.salutation;
    dom.letterClosing.textContent = CONFIG.letter.closing;
    dom.letterSignature.textContent = CONFIG.letter.signature;

    dom.letterParagraphs.innerHTML = "";
    CONFIG.letter.paragraphs.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        dom.letterParagraphs.appendChild(p);
    });

    dom.btnBackStart?.addEventListener("click", () => {
        updateMeter(CONFIG.meter.maxValue, false);
        showView("meter");
    });
}

/* ==========================================================================
   VISTA 6: REGALO #4 — SORPRESA SECRETA Y CALENDARIO
   ========================================================================== */

const MONTHS_ES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
];

const WEEKDAYS_ES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function toIsoDate(year, monthIndex, day) {
    const m = String(monthIndex + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
}

function parseIsoDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
}

function formatLongDateEs(iso) {
    const date = parseIsoDate(iso);
    if (!date) return "";
    const weekday = WEEKDAYS_ES[date.getDay()];
    const day = date.getDate();
    const month = MONTHS_ES[date.getMonth()];
    const year = date.getFullYear();
    const cap = weekday.charAt(0).toUpperCase() + weekday.slice(1);
    return `${cap}, ${day} de ${month} de ${year}`;
}

function getCountdownMessage(iso) {
    const selected = parseIsoDate(iso);
    if (!selected) return CONFIG.calendar.emptyHint;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffMs = selected.getTime() - today.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays > 1) {
        return `Fecha especial guardada ♥ Faltan ${diffDays} días para celebrarlo.`;
    }
    if (diffDays === 1) {
        return "¡Mañana es nuestro día especial! ♥";
    }
    if (diffDays === 0) {
        return "¡Hoy es nuestro día especial! ♥";
    }
    const pastDays = Math.abs(diffDays);
    return pastDays === 1
        ? "Recuerdo guardado en el corazón (ayer) ♥"
        : `Recuerdo guardado en el corazón (hace ${pastDays} días) ♥`;
}

function setSurpriseStep(stepNumber, celebrate = false) {
    state.surpriseStep = stepNumber;

    dom.surpriseStages.forEach(stage => {
        const isCurrent = Number(stage.dataset.step) === stepNumber;
        stage.hidden = !isCurrent;
        stage.classList.toggle("is-active", isCurrent);
    });

    dom.surpriseStepPills.forEach(pill => {
        const isCurrent = Number(pill.dataset.surpriseStep) === stepNumber;
        pill.classList.toggle("is-active", isCurrent);
        pill.setAttribute("aria-selected", String(isCurrent));
    });

    if (celebrate && stepNumber === 2 && dom.btnBigLove) {
        triggerHeartBurst(dom.btnBigLove);
    }
}

function initCalendar() {
    const cal = CONFIG.calendar;
    if (!dom.calendarDays) return;

    if (dom.calendarWindowName) dom.calendarWindowName.textContent = cal.windowName;
    if (dom.calendarBadge) dom.calendarBadge.textContent = cal.badge;
    if (dom.surpriseStepHeading) dom.surpriseStepHeading.textContent = cal.flowersTitle;
    if (dom.surpriseFlowersSubtitle) dom.surpriseFlowersSubtitle.textContent = cal.flowersSubtitle;
    if (dom.bigLoveKicker) dom.bigLoveKicker.textContent = cal.bigLoveKicker;
    if (dom.bigLoveText) dom.bigLoveText.textContent = cal.bigLoveText;
    if (dom.bigLoveSub) dom.bigLoveSub.textContent = cal.bigLoveSub;
    if (dom.calendarTitle) dom.calendarTitle.textContent = cal.title;
    if (dom.calendarSubtitle) dom.calendarSubtitle.textContent = cal.subtitle;
    if (dom.meetNoteInput) dom.meetNoteInput.placeholder = cal.notePlaceholder;

    dom.bloomFlowers.forEach(flowerBtn => {
        flowerBtn.addEventListener("click", () => {
            const idx = Number(flowerBtn.dataset.flowerIdx) || 0;
            flowerBtn.classList.add("is-bloomed");
            const msgEl = document.getElementById(`flower-msg-${idx}`);
            if (msgEl && cal.flowerMessages[idx]) {
                msgEl.textContent = cal.flowerMessages[idx];
            }
            triggerHeartBurst(flowerBtn);
        });
    });

    dom.btnToStep2?.addEventListener("click", () => setSurpriseStep(2, true));

    dom.btnBigLove?.addEventListener("click", () => {
        triggerHeartBurst(dom.btnBigLove);
        if (dom.bigLoveEcho && Array.isArray(cal.bigLoveEchoes) && cal.bigLoveEchoes.length > 0) {
            const echo = cal.bigLoveEchoes[state.bigLoveTapCount % cal.bigLoveEchoes.length];
            dom.bigLoveEcho.textContent = echo;
            state.bigLoveTapCount += 1;
        }
    });

    dom.btnToStep3?.addEventListener("click", () => setSurpriseStep(3, false));
    dom.btnReplaySurprise?.addEventListener("click", () => setSurpriseStep(1, false));

    dom.surpriseStepPills.forEach(pill => {
        pill.addEventListener("click", () => {
            const targetStep = Number(pill.dataset.surpriseStep) || 1;
            setSurpriseStep(targetStep, targetStep === 2);
        });
    });

    setSurpriseStep(1, false);

    const savedDate = safeReadStorage(STORAGE_KEYS.meetDate);
    const parsedSaved = parseIsoDate(savedDate);
    if (parsedSaved) {
        state.selectedMeetDate = savedDate;
        state.calendarYear = parsedSaved.getFullYear();
        state.calendarMonth = parsedSaved.getMonth();
    }

    const savedNote = safeReadStorage(STORAGE_KEYS.meetNote);
    if (savedNote !== null && dom.meetNoteInput) {
        dom.meetNoteInput.value = savedNote;
    }

    dom.meetNoteInput?.addEventListener("input", event => {
        safeWriteStorage(STORAGE_KEYS.meetNote, event.target.value);
    });

    dom.btnCalPrev?.addEventListener("click", () => {
        state.calendarMonth -= 1;
        if (state.calendarMonth < 0) {
            state.calendarMonth = 11;
            state.calendarYear -= 1;
        }
        renderCalendar();
    });

    dom.btnCalNext?.addEventListener("click", () => {
        state.calendarMonth += 1;
        if (state.calendarMonth > 11) {
            state.calendarMonth = 0;
            state.calendarYear += 1;
        }
        renderCalendar();
    });

    dom.btnCalToday?.addEventListener("click", () => {
        const now = new Date();
        state.calendarYear = now.getFullYear();
        state.calendarMonth = now.getMonth();
        renderCalendar();
    });

    dom.btnClearMeet?.addEventListener("click", () => {
        state.selectedMeetDate = null;
        safeRemoveStorage(STORAGE_KEYS.meetDate);
        renderCalendar();
        renderMeetSummary();
        showToast("Fecha limpiada · Puedes elegir otro día cuando quieras ♥");
    });

    dom.btnCopyMeet?.addEventListener("click", () => {
        if (!state.selectedMeetDate) return;
        const formatted = formatLongDateEs(state.selectedMeetDate);
        const note = dom.meetNoteInput?.value.trim();
        const message = note
            ? `Marqué el ${formatted} como nuestra fecha especial ♥\nNota: "${note}"`
            : `Marqué el ${formatted} como nuestra fecha especial ♥`;

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard
                .writeText(message)
                .then(() => showToast("¡Fecha copiada para compartir! 💌"))
                .catch(() => showToast(message));
        } else {
            showToast("Fecha lista: " + formatted);
        }
    });

    renderCalendar();
    renderMeetSummary();
}

function renderCalendar() {
    if (!dom.calendarDays || !dom.calendarMonthLabel) return;

    const year = state.calendarYear;
    const month = state.calendarMonth;
    dom.calendarMonthLabel.textContent = `${MONTHS_ES[month]} ${year}`;

    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const now = new Date();
    const todayIso = toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());

    dom.calendarDays.innerHTML = "";

    for (let i = 0; i < startOffset; i += 1) {
        const empty = document.createElement("span");
        empty.className = "cal-day cal-day--empty";
        empty.setAttribute("aria-hidden", "true");
        dom.calendarDays.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
        const iso = toIsoDate(year, month, day);
        const isToday = iso === todayIso;
        const isSelected = iso === state.selectedMeetDate;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";
        if (isToday) btn.classList.add("cal-day--today");
        if (isSelected) btn.classList.add("cal-day--selected");

        btn.setAttribute("aria-pressed", String(isSelected));
        btn.setAttribute(
            "aria-label",
            isSelected
                ? `${formatLongDateEs(iso)} — Fecha especial marcada`
                : `Marcar ${formatLongDateEs(iso)} como nuestra fecha especial`
        );

        const numSpan = document.createElement("span");
        numSpan.textContent = String(day);
        btn.appendChild(numSpan);

        if (isSelected) {
            const heartSpan = document.createElement("span");
            heartSpan.className = "cal-day__heart";
            heartSpan.setAttribute("aria-hidden", "true");
            heartSpan.textContent = "♥";
            btn.appendChild(heartSpan);
        }

        btn.addEventListener("click", () => {
            state.selectedMeetDate = iso;
            safeWriteStorage(STORAGE_KEYS.meetDate, iso);
            renderCalendar();
            renderMeetSummary();
            triggerHeartBurst(btn);
            showToast(`¡${formatLongDateEs(iso)} marcada como nuestra fecha especial! ♥`);
        });

        dom.calendarDays.appendChild(btn);
    }
}

function renderMeetSummary() {
    const cal = CONFIG.calendar;
    if (!dom.meetSummaryDate || !dom.meetSummaryCountdown) return;

    if (!state.selectedMeetDate) {
        if (dom.meetSummaryBadge) dom.meetSummaryBadge.textContent = cal.emptyBadge;
        dom.meetSummaryDate.textContent = cal.emptyDate;
        dom.meetSummaryCountdown.textContent = cal.emptyHint;
        if (dom.btnCopyMeet) dom.btnCopyMeet.disabled = true;
        if (dom.btnClearMeet) dom.btnClearMeet.hidden = true;
        return;
    }

    if (dom.meetSummaryBadge) dom.meetSummaryBadge.textContent = cal.selectedBadge;
    dom.meetSummaryDate.textContent = formatLongDateEs(state.selectedMeetDate);
    dom.meetSummaryCountdown.textContent = getCountdownMessage(state.selectedMeetDate);
    if (dom.btnCopyMeet) dom.btnCopyMeet.disabled = false;
    if (dom.btnClearMeet) dom.btnClearMeet.hidden = false;
}

/* ==========================================================================
   NAVEGACIÓN DECLARATIVA Y ARRANQUE
   ========================================================================== */

function initNavigationButtons() {
    document.querySelectorAll("[data-nav]").forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.nav;
            if (target) showView(target);
        });
    });
}

function initApp() {
    document.title = CONFIG.pageTitle;
    initThemeSystem();
    initCodeWindow();
    initFloatingHearts();
    initMeter();
    initHub();
    initBouquet();
    initMemorySection();
    initLetter();
    initCalendar();
    initNavigationButtons();
    showView("meter");
}

document.addEventListener("DOMContentLoaded", initApp);
