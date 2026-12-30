/* Ilustraciones vectoriales, iconos y escenas de historieta — PRE-ESBAS */
(function () {
  const I = (name) => {
    const paths = {
      home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M9.5 19.5v-5h5v5"/>',
      landmark: '<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>',
      hose: '<circle cx="8.5" cy="14.5" r="5.5"/><circle cx="8.5" cy="14.5" r="2"/><path d="M14 14.5h7"/><path d="M18 12l3 2.5-3 2.5"/>',
      scba: '<rect x="8" y="3" width="8" height="13" rx="4"/><path d="M10 3V1.8h4V3"/><path d="M10 19h4v2.2h-4z"/><path d="M12 16v3"/><path d="M16 10h3.5a2 2 0 0 1 2 2v3"/>',
      fan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 2-6 5-6 0 4-2 6-5 6ZM14 12c4 0 6 2 6 5-4 0-6-2-6-5ZM12 14c0 4-2 6-5 6 0-4 2-6 5-6ZM10 12c-4 0-6-2-6-5 4 0 6 2 6 5Z"/>',
      rope: '<path d="M4 5c6 0 6 4 0 4s-6 4 0 4 6 4 0 4"/><path d="M20 19c-6 0-6-4 0-4s6-4 0-4-6-4 0-4"/>',
      heart: '<path d="M20.5 8.5c0 5-8.5 10-8.5 10S3.5 13.5 3.5 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5Z"/><path d="M3 12h4l1.8-3 3 6 2-3H21"/>',
      route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.5"/>',
      clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10h7M8.5 14h7M8.5 18h4"/>',
      notebook: '<path d="M6 3h12v18H6z"/><path d="M6 7h12M6 11h12M9 3v18"/><path d="M12 15h3"/>',
      comic: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M3 12h9M12 9h9"/><path d="M15.5 9.5 14 11l1.5 1.5"/>',
      flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
      file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      check: '<path d="m5 12 4.5 4.5L19 7"/>',
      arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
      arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
      play: '<path d="M8 5.5v13l10-6.5z"/>',
      lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
      spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>',
      trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/><path d="M12 14v4M8 21h8M9 18h6"/>',
      book: '<path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1z"/><path d="M12 6v14"/>',
      refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>',
      send: '<path d="m21 3-7 18-4-8-8-4z"/><path d="M10 13 21 3"/>',
      flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
      download: '<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
      volume: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
      chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V7M16 16v-8M20 16v-3"/>',
      alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.2"/>',
      bulb: '<path d="M9 18h6M10 21h4"/><path d="M8.5 15.5a6 6 0 1 1 7 0c-.8.6-1 1.3-1 2.5h-5c0-1.2-.2-1.9-1-2.5Z"/>',
      chevron: '<path d="m6 9 6 6 6-6"/>',
      external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
      fire: '<path d="M12 2.5c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 1.5.8 2.4 1.6 2.4C10 7.5 11 5 12 2.5Z"/>',
      list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
      award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/><path d="m10 9 1.5 1.5L14.5 7.5"/>',
      shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
      expand: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
      minus: '<path d="M5 12h14"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      camera: '<path d="M3.5 8.5h9.2a1 1 0 0 1 1 1v1.4l5-2.9v8l-5-2.9v1.4a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z"/><circle cx="8" cy="12.5" r="1.6"/>',
      bolt: '<path d="M13 2.5 5 13.5h6L10.5 21.5 19 10.5h-6z"/>'
    };
    return paths[name] || paths.spark;
  };

  window.ICONS = I;
  window.iconSvg = function (name, size, cls) {
    return `<svg class="ico ${cls || ''}" width="${size || 24}" height="${size || 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I(name)}</svg>`;
  };

  /* ---------- HERO ---------- */
  window.heroArt = function () {
    return `
<svg class="hero-art" viewBox="0 0 520 560" role="img" aria-label="Ilustración de un bombero voluntario con casco y llamas">
  <defs>
    <radialGradient id="heroGlow" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#F6C453" stop-opacity=".42"/>
      <stop offset="55%" stop-color="#E5482D" stop-opacity=".18"/>
      <stop offset="100%" stop-color="#0E1621" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="heroCoat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#243449"/><stop offset="100%" stop-color="#0F1824"/>
    </linearGradient>
    <linearGradient id="heroHelmet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFE08A"/><stop offset="55%" stop-color="#F6C453"/><stop offset="100%" stop-color="#D99A1C"/>
    </linearGradient>
    <linearGradient id="heroFlame" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#B5321F"/><stop offset="55%" stop-color="#E5482D"/><stop offset="100%" stop-color="#F47B20"/>
    </linearGradient>
    <linearGradient id="heroFlame2" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#E5482D"/><stop offset="60%" stop-color="#F47B20"/><stop offset="100%" stop-color="#F6C453"/>
    </linearGradient>
  </defs>
  <circle cx="260" cy="270" r="250" fill="url(#heroGlow)"/>
  <g opacity=".35" stroke="#F7F1E3" stroke-width="1.5" fill="none">
    <circle cx="260" cy="270" r="212" stroke-dasharray="2 10"/>
    <circle cx="260" cy="270" r="178" stroke-dasharray="2 14"/>
  </g>
  <g class="hero-flames">
    <path d="M78 520 C60 430 128 392 122 314 C174 346 172 274 222 226 C226 296 276 288 286 342 C322 316 342 366 374 336 C386 404 446 428 426 520 Z" fill="url(#heroFlame)" opacity=".95"/>
    <path d="M132 520 C120 462 174 430 176 378 C214 402 220 352 256 316 C258 368 300 376 304 414 C336 396 352 430 380 412 C388 456 416 476 400 520 Z" fill="url(#heroFlame2)"/>
    <path d="M206 520 C196 480 232 458 238 420 C264 440 278 410 300 392 C302 430 330 448 330 476 C352 468 366 486 366 520 Z" fill="#F6C453" opacity=".92"/>
    <g fill="#F6C453">
      <circle cx="92" cy="250" r="5"/><circle cx="132" cy="174" r="3.5"/><circle cx="410" cy="220" r="4.5"/><circle cx="444" cy="300" r="3"/>
      <path d="m70 350 4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="m436 150 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
    </g>
  </g>
  <!-- figure -->
  <g class="hero-figure">
    <path d="M152 560 C152 462 194 414 260 414 C326 414 368 462 368 560 Z" fill="url(#heroCoat)"/>
    <path d="M206 432 C222 464 238 480 260 480 C282 480 298 464 314 432 L326 444 C308 486 286 500 260 500 C234 500 212 486 194 444 Z" fill="#0B121B"/>
    <path d="M188 508 C218 494 302 494 332 508 L336 530 C300 514 220 514 184 530 Z" fill="#F6C453"/>
    <path d="M180 544 C220 528 300 528 340 544 L342 560 L178 560 Z" fill="#D8DEE8" opacity=".88"/>
    <rect x="254" y="500" width="12" height="60" fill="#0B121B" opacity=".55"/>
    <path d="M160 520 C142 500 128 512 118 536 C112 548 120 560 132 560 L160 560 Z" fill="#1B2A3D"/>
    <path d="M360 520 C378 500 392 512 402 536 C408 548 400 560 388 560 L360 560 Z" fill="#1B2A3D"/>
    <path d="M204 470 C190 486 188 504 196 518" fill="none" stroke="#F6C453" stroke-width="7" stroke-linecap="round"/>
    <path d="M316 470 C330 486 332 504 324 518" fill="none" stroke="#F6C453" stroke-width="7" stroke-linecap="round"/>
    <!-- neck -->
    <path d="M234 348 h52 v58 c0 20 -52 20 -52 0z" fill="#C98E63"/>
    <!-- head -->
    <ellipse cx="260" cy="296" rx="60" ry="68" fill="#E8B48A"/>
    <ellipse cx="200" cy="300" rx="10" ry="15" fill="#D89B70"/><ellipse cx="320" cy="300" rx="10" ry="15" fill="#D89B70"/>
    <path d="M220 300 q12 -10 24 0" fill="none" stroke="#101820" stroke-width="5" stroke-linecap="round"/>
    <path d="M276 300 q12 -10 24 0" fill="none" stroke="#101820" stroke-width="5" stroke-linecap="round"/>
    <path d="M226 286 q10 -6 20 -2M274 284 q10 -4 20 2" fill="none" stroke="#101820" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M258 306 q-4 14 4 18" fill="none" stroke="#B97B55" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M242 338 q18 14 36 0" fill="none" stroke="#8C4A36" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M220 350 q40 20 80 0" fill="none" stroke="#C98E63" stroke-width="3" opacity=".7"/>
    <!-- helmet -->
    <path d="M190 262 C190 178 330 178 330 262 Z" fill="url(#heroHelmet)"/>
    <path d="M246 194 C252 180 268 180 274 194 L274 250 L246 250 Z" fill="#FFF3CF" opacity=".7"/>
    <path d="M166 256 C206 280 314 280 354 256 C364 272 350 288 330 290 C290 300 230 300 190 290 C170 288 156 272 166 256 Z" fill="#E5482D"/>
    <path d="M172 268 C214 288 306 288 348 268" fill="none" stroke="#B5321F" stroke-width="4" opacity=".65"/>
    <!-- shield -->
    <path d="M228 246 H292 L284 304 Q260 320 236 304 Z" fill="#0E1621" stroke="#F6C453" stroke-width="4"/>
    <path d="M260 262 C264 274 274 278 274 290 C274 298 268 304 260 304 C252 304 246 298 246 290 C246 282 252 278 254 272 C255 276 258 276 258 274 C258 268 259 264 260 262 Z" fill="#F6C453"/>
    <text x="260" y="317" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="12.5" letter-spacing=".6" fill="#F6C453">PRE-ESBAS</text>
    <!-- shadow base -->
    <ellipse cx="260" cy="558" rx="150" ry="14" fill="#070C13" opacity=".55"/>
  </g>
</svg>`;
  };

  /* ---------- SCBA FLOW DIAGRAM ---------- */
  window.scbaFlowSvg = function () {
    const box = (x, w, title, sub, color, iconPath) => `
      <g transform="translate(${x} 42)">
        <rect width="${w}" height="132" rx="18" fill="#FFFFFF" stroke="#D9D2C3" stroke-width="2"/>
        <rect x="18" y="18" width="44" height="44" rx="12" fill="${color}1A"/>
        <g transform="translate(28 28)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${iconPath}</g>
        <text x="18" y="90" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="23" fill="#101820">${title}</text>
        <text x="18" y="112" font-family="Manrope, Arial, sans-serif" font-weight="600" font-size="13" fill="#5B6775">${sub}</text>
      </g>`;
    const arrow = (x) => `<g transform="translate(${x} 104)" fill="none" stroke="#E5482D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0h34"/><path d="m26 -7 8 7-8 7"/></g>`;
    return `
<svg class="diagram-svg" viewBox="0 0 860 210" role="img" aria-label="Esquema del recorrido del aire en el SCBA">
  <rect x="0" y="0" width="860" height="210" rx="20" fill="#F7F4ED"/>
  ${box(16, 176, 'Cilindro', '4500 psi · aire comprimido', '#E5482D', '<rect x="4" y="1" width="12" height="20" rx="6"/><path d="M7 21v4h6v-4"/>')}
  ${arrow(200)}
  ${box(242, 190, '1.ª etapa', 'Reduce a 100-150 psi', '#D98E04', '<path d="M2 13h20M6 8l-4 5 4 5M18 8l4 5-4 5"/>')}
  ${arrow(440)}
  ${box(482, 190, '2.ª etapa', 'A demanda · presión positiva', '#2F6FED', '<path d="M4 12h12a4 4 0 0 1 0 8H8"/><circle cx="7" cy="12" r="4"/><path d="M18 6v12"/>')}
  ${arrow(680)}
  ${box(722, 122, 'Máscara', 'Sello hermético', '#0E9384', '<rect x="2" y="5" width="20" height="14" rx="6"/><path d="M6 12h12M8 18v3M16 18v3"/>')}
  <g transform="translate(430 188)">
    <rect x="-92" y="-13" width="184" height="26" rx="13" fill="#0E1621"/>
    <text x="0" y="5" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="700" font-size="12" fill="#F6C453">PRESIÓN POSITIVA = SELLO PROTEGIDO</text>
  </g>
</svg>`;
  };

  /* ---------- DIAGRAMS dispatcher ---------- */
  window.diagramSvg = function (name) {
    if (name === 'scbaFlow') return window.scbaFlowSvg();
    return '';
  };

  /* ---------- COMIC HELPERS ---------- */
  function person(x, y, s, o) {
    o = o || {};
    const coat = o.coat || '#1B2A3D', helmet = o.helmet || '#F6C453', dark = o.dark || '#D99A1C';
    const skin = o.skin || '#E8B48A', stripe = o.stripe || '#F6C453';
    let arms = '';
    if (o.arms === 'up') {
      arms = `<path d="M-27 -20 Q-50 -36 -44 -70" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><path d="M27 -20 Q50 -36 44 -70" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="-44" cy="-73" r="8" fill="${skin}"/><circle cx="44" cy="-73" r="8" fill="${skin}"/>`;
    } else if (o.arms === 'point') {
      arms = `<path d="M-27 -20 Q-44 8 -40 40" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="-40" cy="43" r="8" fill="${skin}"/><path d="M27 -20 Q50 -24 72 -42" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="75" cy="-44" r="8" fill="${skin}"/>`;
    } else if (o.arms === 'press') {
      arms = `<path d="M-27 -20 Q-50 0 -40 36" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="-40" cy="39" r="8" fill="${skin}"/><path d="M27 -20 Q50 0 40 36" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="40" cy="39" r="8" fill="${skin}"/>`;
    } else {
      arms = `<path d="M-27 -20 Q-46 6 -40 38" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="-40" cy="41" r="8" fill="${skin}"/><path d="M27 -20 Q46 6 40 38" fill="none" stroke="${coat}" stroke-width="14" stroke-linecap="round"/><circle cx="40" cy="41" r="8" fill="${skin}"/>`;
    }
    const eyes = o.closed
      ? `<path d="M-13 -65 q5 4 10 0M3 -65 q5 4 10 0" fill="none" stroke="#101820" stroke-width="2.6" stroke-linecap="round"/>`
      : `<circle cx="-8" cy="-66" r="2.6" fill="#101820"/><circle cx="8" cy="-66" r="2.6" fill="#101820"/>`;
    const mouth = o.smile === false
      ? `<path d="M-6 -52 q6 -4 12 0" fill="none" stroke="#8C4A36" stroke-width="2.6" stroke-linecap="round"/>`
      : `<path d="M-7 -53 q7 7 14 0" fill="none" stroke="#8C4A36" stroke-width="2.6" stroke-linecap="round"/>`;
    const noHelmet = o.noHelmet
      ? `<path d="M-24 -76 q-4 -28 24 -30 q28 2 24 30 q-24 -10 -48 0z" fill="#101820"/>`
      : `<path d="M-31 -74 Q-28 -108 0 -112 Q28 -108 31 -74 Z" fill="${helmet}"/><rect x="-38" y="-79" width="76" height="10" rx="5" fill="${dark}"/><path d="M-9 -105 L9 -105 L7 -84 L-7 -84 Z" fill="#F7F1E3"/><path d="M0 -102 Q6 -94 0 -88 Q-6 -94 0 -102Z" fill="#E5482D"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${arms}
      <path d="M-18 45 L-22 112 L-4 112 L0 62 L4 112 L22 112 L18 45 Z" fill="#101820"/>
      <rect x="-29" y="105" width="25" height="13" rx="4" fill="#070C13"/><rect x="4" y="105" width="25" height="13" rx="4" fill="#070C13"/>
      <path d="M-30 -28 Q0 -42 30 -28 L36 50 L-36 50 Z" fill="${coat}"/>
      <rect x="-35" y="10" width="70" height="9" fill="${stripe}"/><rect x="-35" y="24" width="70" height="5" fill="#E8ECF2" opacity=".82"/>
      <circle cx="0" cy="-64" r="24" fill="${skin}"/>
      ${eyes}${mouth}
      ${noHelmet}
    </g>`;
  }

  function flame(x, y, s, col1, col2) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0 C-34 -26 -30 -58 -12 -82 C-8 -62 6 -58 4 -80 C28 -64 38 -30 22 -6 C16 -18 6 -18 0 0 Z" fill="${col1 || '#E5482D'}"/>
      <path d="M0 -4 C-16 -22 -14 -40 -4 -54 C0 -42 10 -40 8 -54 C20 -42 22 -22 12 -10 C8 -18 4 -12 0 -4 Z" fill="${col2 || '#F6C453'}"/>
    </g>`;
  }

  function bubbleSvg(x, y, w, h, text, fill) {
    return `<g transform="translate(${x} ${y})">
      <rect width="${w}" height="${h}" rx="${Math.min(h / 2, 22)}" fill="${fill || '#F7F1E3'}" stroke="#101820" stroke-width="4"/>
      <text x="${w / 2}" y="${h / 2 + 6}" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="26" fill="#101820">${text}</text>
    </g>`;
  }

  /* ---------- COMIC SCENES ---------- */
  const scenes = {
    'roma-fire': () => `
      <rect width="400" height="300" fill="#141D2B"/>
      <circle cx="322" cy="54" r="24" fill="#F7F1E3" opacity=".85"/><circle cx="312" cy="48" r="22" fill="#141D2B"/>
      <g fill="#F7F1E3" opacity=".55"><circle cx="40" cy="40" r="2"/><circle cx="96" cy="68" r="1.6"/><circle cx="170" cy="34" r="2"/><circle cx="238" cy="60" r="1.5"/><circle cx="370" cy="92" r="1.8"/></g>
      <g fill="#223045">
        <rect x="0" y="170" width="64" height="130"/><rect x="58" y="140" width="54" height="160"/><rect x="104" y="186" width="70" height="114"/>
        <path d="M196 300V178h26v-22h18v22h26v122z"/><rect x="268" y="160" width="58" height="140"/><rect x="320" y="190" width="80" height="110"/>
        <path d="M18 170 32 150 46 170zM68 140 85 118 102 140zM278 160 297 136 316 160z"/>
      </g>
      <g fill="#F6C453" opacity=".55"><rect x="72" y="160" width="10" height="16"/><rect x="90" y="160" width="10" height="16"/><rect x="72" y="192" width="10" height="16"/><rect x="288" y="178" width="10" height="16"/><rect x="288" y="210" width="10" height="16"/></g>
      <g fill="#3A4A61"><ellipse cx="160" cy="112" rx="58" ry="24"/><ellipse cx="220" cy="88" rx="48" ry="22"/><ellipse cx="278" cy="108" rx="62" ry="26"/><ellipse cx="330" cy="140" rx="46" ry="20"/></g>
      ${flame(190, 300, 2.3, '#E5482D', '#F6C453')}
      ${flame(276, 300, 1.7, '#F47B20', '#FFE08A')}
      ${flame(126, 300, 1.3, '#D93B24', '#F47B20')}
      <g fill="#F6C453"><circle cx="244" cy="128" r="3"/><circle cx="310" cy="90" r="2.4"/><circle cx="126" cy="142" r="2.6"/></g>`,

    'vigiles-chain': () => `
      <rect width="400" height="300" fill="#F3B24A"/>
      <circle cx="200" cy="170" r="150" fill="#F6C453" opacity=".55"/>
      <rect x="0" y="246" width="400" height="54" fill="#B57A3B"/>
      <path d="M0 246h400" stroke="#101820" stroke-width="4"/>
      ${flame(330, 250, 1.4, '#E5482D', '#F6C453')}
      <g fill="#D18B2C" opacity=".55"><rect x="24" y="120" width="34" height="126"/><rect x="330" y="100" width="40" height="146"/></g>
      ${person(108, 142, 0.92, { coat: '#8C3B2E', helmet: '#F6C453', arms: 'up' })}
      ${person(292, 142, 0.92, { coat: '#8C3B2E', helmet: '#F6C453', arms: 'up', skin: '#C98E63' })}
      <g transform="translate(200 96)">
        <path d="M-22 -18h44l-6 38h-32z" fill="#7C5A3A" stroke="#101820" stroke-width="4"/>
        <path d="M-25 -18h50" stroke="#101820" stroke-width="5" stroke-linecap="round"/>
        <path d="M-17 -18q17 -18 34 0" fill="none" stroke="#101820" stroke-width="4"/>
        <ellipse cx="0" cy="-16" rx="19" ry="5" fill="#4BA3E3"/>
        <path d="M-8 -28q8 -10 16 0" fill="none" stroke="#4BA3E3" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g fill="none" stroke="#101820" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M146 78q14 -12 28 0"/><path d="M228 78q14 -12 28 0"/></g>`,

    'cohorts': () => `
      <rect width="400" height="300" fill="#1B2A3D"/>
      <text x="200" y="268" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="92" fill="#F6C453" opacity=".14">X COHORTES</text>
      <g opacity=".9">
        ${[52, 116, 180, 244, 308].map(x => person(x, 96, 0.42, { coat: '#E5482D', helmet: '#F6C453', stripe: '#F7F1E3' })).join('')}
        ${[52, 116, 180, 244, 308].map(x => person(x, 178, 0.42, { coat: '#E5482D', helmet: '#F6C453', stripe: '#F7F1E3', skin: '#C98E63' })).join('')}
      </g>
      <g transform="translate(176 236)">
        <rect x="-50" y="-20" width="100" height="34" rx="17" fill="#F7F1E3"/>
        <text x="0" y="4" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="22" fill="#101820">10,000 BOMBEROS</text>
      </g>`,

    'roma-cuna': () => `
      <rect width="400" height="300" fill="#F7F1E3"/>
      <g opacity=".18" fill="#E5482D"><circle cx="40" cy="40" r="26"/><circle cx="360" cy="260" r="40"/><circle cx="350" cy="40" r="14"/></g>
      <g transform="translate(200 128)">
        <path d="M-92 6 C-92 -58 -46 -92 0 -98 C46 -92 92 -58 92 6" fill="none" stroke="#0E9384" stroke-width="8" stroke-linecap="round"/>
        <path d="M-78 16 C-82 -38 -42 -72 0 -78 C42 -72 82 -38 78 16" fill="none" stroke="#0E9384" stroke-width="4" stroke-linecap="round" opacity=".6"/>
        <path d="M-52 -36 C-74 -18 -78 8 -64 28 C-54 10 -42 0 -30 -4 Z" fill="#0E9384"/><path d="M52 -36 C74 -18 78 8 64 28 C54 10 42 0 30 -4 Z" fill="#0E9384"/>
        <path d="M-30 -40 L30 -40 L24 34 Q0 54 -24 34 Z" fill="#E5482D" stroke="#101820" stroke-width="5"/>
        <path d="M0 -26 C6 -10 20 -4 20 12 C20 24 10 32 0 32 C-10 32 -20 24 -20 12 C-20 2 -12 -4 -8 -12 C-6 -6 -2 -6 -2 -10 C-2 -18 -1 -22 0 -26 Z" fill="#F6C453"/>
        <text x="0" y="70" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="38" letter-spacing="2" fill="#101820">ROMA</text>
        <text x="0" y="92" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="700" font-size="11" letter-spacing="1.4" fill="#5B6775">CUNE DEL BOMBERISMO MUNDIAL</text>
      </g>`,

    'hose-fire': () => `
      <rect width="400" height="300" fill="#F7F1E3"/>
      <rect x="0" y="244" width="400" height="56" fill="#D9D2C3"/><path d="M0 244h400" stroke="#101820" stroke-width="4"/>
      <g fill="#D9D2C3" opacity=".7"><rect x="300" y="80" width="60" height="164"/><rect x="250" y="130" width="50" height="114"/></g>
      ${flame(326, 250, 1.2, '#E5482D', '#F6C453')}
      ${person(86, 146, 0.92, { arms: 'point', coat: '#1B2A3D' })}
      <path d="M126 94 C190 60 260 76 310 120" fill="none" stroke="#2F6FED" stroke-width="10" stroke-linecap="round"/>
      <path d="M126 94 C190 60 260 76 310 120" fill="none" stroke="#8FC2FF" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 12"/>
      <g transform="translate(116 100) rotate(12)">
        <rect x="-8" y="-8" width="34" height="16" rx="6" fill="#F6C453" stroke="#101820" stroke-width="4"/>
        <path d="M26 -5h12v10H26z" fill="#E5482D" stroke="#101820" stroke-width="4"/>
      </g>
      <g fill="#2F6FED" opacity=".55"><circle cx="320" cy="122" r="5"/><circle cx="336" cy="132" r="3"/><circle cx="304" cy="108" r="3"/></g>`,

    'nozzle-slam': () => `
      <rect width="400" height="300" fill="#FBE3D8"/>
      <path d="M200 150 0 0v300zM200 150l200-150v300z" fill="#F6C453" opacity=".55"/>
      <g transform="translate(200 150)">
        <path d="M-170 34 C-80 34 -40 34 0 20 L0 56 C-50 56 -110 56 -170 56 Z" fill="#2F6FED" stroke="#101820" stroke-width="5"/>
        <path d="M-10 16 L58 4 L72 46 L0 56 Z" fill="#F6C453" stroke="#101820" stroke-width="5"/>
        <rect x="58" y="6" width="46" height="40" rx="6" fill="#E5482D" stroke="#101820" stroke-width="5"/>
        <g transform="translate(72 -40) rotate(34)"><rect x="-14" y="-70" width="28" height="86" rx="12" fill="#1B2A3D" stroke="#101820" stroke-width="5"/><circle cx="0" cy="20" r="19" fill="#E8B48A" stroke="#101820" stroke-width="5"/></g>
        <g transform="translate(72 22)"><path d="M-20 -8h40v16h-40z" fill="#101820"/><path d="M0 8v28" stroke="#101820" stroke-width="8" stroke-linecap="round"/></g>
        <g fill="none" stroke="#E5482D" stroke-width="5" stroke-linecap="round"><path d="M104 0h26M110 -18l22 -8M110 18l22 8"/></g>
        <text x="122" y="-44" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="64" fill="#E5482D" transform="rotate(8 122 -44)">¡CLAC!</text>
      </g>`,

    'water-hammer': () => `
      <rect width="400" height="300" fill="#101820"/>
      <g fill="#F7F1E3" opacity=".12"><circle cx="30" cy="30" r="2"/><circle cx="370" cy="50" r="2"/><circle cx="60" cy="270" r="2"/><circle cx="340" cy="260" r="2"/></g>
      <path d="M20 166 C60 110 100 222 140 166 C180 110 220 222 260 166 C300 110 340 222 380 166" fill="none" stroke="#2F6FED" stroke-width="36" stroke-linecap="round"/>
      <path d="M20 166 C60 110 100 222 140 166 C180 110 220 222 260 166 C300 110 340 222 380 166" fill="none" stroke="#8FC2FF" stroke-width="10" stroke-linecap="round" stroke-dasharray="6 20"/>
      <g fill="#E5482D"><circle cx="108" cy="148" r="24"/><circle cx="108" cy="148" r="12" fill="#F6C453"/><path d="M108 148 60 120M108 148l48 28" stroke="#E5482D" stroke-width="8" stroke-linecap="round"/></g>
      <g fill="none" stroke="#F6C453" stroke-width="5" stroke-linecap="round"><path d="M226 116q22 50 0 100"/><path d="M246 104q34 62 0 124"/></g>
      <text x="200" y="264" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="28" fill="#F7F1E3">ONDA DE PRESIÓN</text>`,

    'hose-calm': () => `
      <rect width="400" height="300" fill="#E2F5F1"/>
      <circle cx="200" cy="150" r="120" fill="#0E9384" opacity=".12"/>
      <rect x="0" y="248" width="400" height="52" fill="#BFE3DC"/><path d="M0 248h400" stroke="#101820" stroke-width="4"/>
      ${person(128, 144, 0.95, { arms: 'point', coat: '#1B2A3D', helmet: '#0E9384', dark: '#0A6E64', stripe: '#F7F1E3' })}
      <path d="M182 96 C230 96 260 110 300 150" fill="none" stroke="#2F6FED" stroke-width="16" stroke-linecap="round"/>
      <g transform="translate(312 160) rotate(40)">
        <circle r="34" fill="none" stroke="#E5482D" stroke-width="10"/>
        <circle r="34" fill="none" stroke="#F6C453" stroke-width="4" stroke-dasharray="8 12"/>
        <path d="M0 -34V34M-34 0H34M-24 -24 24 24M24 -24-24 24" stroke="#E5482D" stroke-width="5"/>
        <circle r="9" fill="#F6C453" stroke="#101820" stroke-width="4"/>
      </g>
      <g transform="translate(300 60)">
        <circle r="22" fill="#0E9384"/><path d="m-10 0 7 8 14-16" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`,

    'smoke-room': () => `
      <rect width="400" height="300" fill="#1C2635"/>
      <rect x="0" y="240" width="400" height="60" fill="#0F1722"/>
      <g fill="#3B475B" opacity=".85"><ellipse cx="90" cy="90" rx="80" ry="50"/><ellipse cx="190" cy="70" rx="90" ry="52"/><ellipse cx="300" cy="96" rx="86" ry="48"/><ellipse cx="350" cy="170" rx="60" ry="44"/></g>
      <g fill="#4C5A70" opacity=".55"><ellipse cx="120" cy="140" rx="70" ry="40"/><ellipse cx="250" cy="130" rx="76" ry="38"/></g>
      ${flame(48, 244, 0.75, '#E5482D', '#F6C453')}
      ${person(210, 150, 0.95, { coat: '#0E1621', helmet: '#F6C453', stripe: '#F6C453' })}
      <g transform="translate(210 80)">
        <rect x="-24" y="-10" width="48" height="20" rx="6" fill="#101820" stroke="#F6C453" stroke-width="3"/>
        <text x="0" y="5" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="13" fill="#F6C453">HUD</text>
        <circle cx="-18" cy="0" r="3" fill="#4BA3E3"/><circle cx="18" cy="0" r="3" fill="#E5482D"/>
      </g>
      <g stroke="#F6C453" stroke-width="2" fill="none" opacity=".5"><path d="M150 64q60 -30 120 0"/><path d="M136 44q74 -38 148 0"/></g>`,

    'pass-fall': () => `
      <rect width="400" height="300" fill="#1C2635"/>
      <rect x="0" y="232" width="400" height="68" fill="#0F1722"/>
      <g fill="#3B475B" opacity=".55"><ellipse cx="80" cy="70" rx="80" ry="42"/><ellipse cx="250" cy="54" rx="100" ry="44"/></g>
      <g transform="translate(62 232)">
        <rect x="0" y="-48" width="210" height="48" rx="24" fill="#1B2A3D" stroke="#101820" stroke-width="4"/>
        <rect x="18" y="-40" width="20" height="32" fill="#F6C453"/><rect x="60" y="-40" width="20" height="32" fill="#F6C453"/>
        <circle cx="212" cy="-24" r="28" fill="#E8B48A" stroke="#101820" stroke-width="4"/>
        <path d="M190 -44q22 -24 44 0z" fill="#F6C453" stroke="#101820" stroke-width="4"/>
        <path d="M206 -22q5 4 10 0" fill="none" stroke="#101820" stroke-width="3" stroke-linecap="round"/>
        <rect x="88" y="-64" width="40" height="28" rx="7" fill="#F6C453" stroke="#101820" stroke-width="4"/>
        <circle cx="108" cy="-50" r="7" fill="#E5482D" class="blink"/>
      </g>
      <g transform="translate(150 140)" fill="none" stroke="#E5482D" stroke-width="4" stroke-linecap="round"><path d="M-24 0q-10 18 0 36"/><path d="M-38 -8q-16 26 0 52"/></g>
      <text x="112" y="116" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="28" fill="#F6C453">bip... bip...</text>`,

    'pass-alarm': () => `
      <rect width="400" height="300" fill="#101820"/>
      <g opacity=".35" fill="#E5482D"><circle cx="0" cy="0" r="120"/><circle cx="400" cy="300" r="140"/></g>
      <g transform="translate(200 154)">
        <g fill="none" stroke="#F6C453" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M-118 -26q-18 26 0 52"/><path d="M-142 -44q-30 44 0 88"/><path d="M118 -26q18 26 0 52"/><path d="M142 -44q30 44 0 88"/></g>
        <rect x="-64" y="-76" width="128" height="152" rx="22" fill="#F6C453" stroke="#101820" stroke-width="6"/>
        <rect x="-42" y="-54" width="84" height="34" rx="8" fill="#101820"/>
        <text x="0" y="-30" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="26" fill="#F6C453">PASS</text>
        <circle cx="-34" cy="8" r="13" fill="#E5482D" class="blink"/><circle cx="0" cy="8" r="13" fill="#2F6FED"/><circle cx="34" cy="8" r="13" fill="#F7F1E3"/>
        <rect x="-38" y="36" width="76" height="18" rx="9" fill="#101820"/>
        <text x="0" y="50" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="10" fill="#F6C453">&gt; 95 dB</text>
      </g>`,

    'mayday-found': () => `
      <rect width="400" height="300" fill="#162131"/>
      <rect x="0" y="240" width="400" height="60" fill="#0C131D"/>
      <g fill="#F6C453" opacity=".14"><path d="M310 110 40 240h120z"/></g>
      ${person(316, 148, 0.92, { arms: 'point', coat: '#1B2A3D', helmet: '#F6C453', stripe: '#F7F1E3' })}
      <g transform="translate(316 80)"><circle r="22" fill="#F7F1E3" stroke="#101820" stroke-width="4"/><circle r="14" fill="#FFF3C4"/><path d="M-30 110 20 70" stroke="#F6C453" stroke-width="10" opacity=".25"/></g>
      <g transform="translate(62 240) rotate(-4)">
        <rect x="0" y="-42" width="150" height="42" rx="21" fill="#1B2A3D" stroke="#101820" stroke-width="4"/>
        <rect x="18" y="-34" width="18" height="28" fill="#F6C453"/>
        <circle cx="154" cy="-22" r="24" fill="#E8B48A" stroke="#101820" stroke-width="4"/>
        <path d="M134 -40q20 -22 40 0z" fill="#F6C453" stroke="#101820" stroke-width="4"/>
        <rect x="64" y="-58" width="34" height="24" rx="6" fill="#E5482D" stroke="#101820" stroke-width="4"/>
      </g>
      <g transform="translate(98 178)">
        <rect width="172" height="42" rx="21" fill="#E5482D" stroke="#101820" stroke-width="4"/>
        <text x="86" y="29" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="27" fill="#FFFFFF">¡MAYDAY!</text>
      </g>`,

    'house-smoke': () => `
      <rect width="400" height="300" fill="#F7F1E3"/>
      <rect x="0" y="252" width="400" height="48" fill="#D9D2C3"/><path d="M0 252h400" stroke="#101820" stroke-width="4"/>
      <g transform="translate(110 70)">
        <path d="M-14 50 110 -6 234 50Z" fill="#E5482D" stroke="#101820" stroke-width="5"/>
        <rect x="0" y="50" width="220" height="150" fill="#FFF9EC" stroke="#101820" stroke-width="5"/>
        <rect x="18" y="128" width="52" height="72" fill="#1B2A3D" stroke="#101820" stroke-width="4"/>
        <rect x="150" y="72" width="54" height="48" fill="#BFE3DC" stroke="#101820" stroke-width="4"/>
        <path d="M150 96h54M177 72v48" stroke="#101820" stroke-width="3"/>
        <rect x="80" y="76" width="50" height="54" fill="#F6C453" opacity=".65" stroke="#101820" stroke-width="3"/>
      </g>
      <g fill="#8C97A6" opacity=".8"><ellipse cx="150" cy="160" rx="30" ry="18"/><ellipse cx="190" cy="142" rx="34" ry="20"/><ellipse cx="236" cy="162" rx="28" ry="18"/><ellipse cx="268" cy="128" rx="24" ry="16"/></g>
      ${person(52, 168, 0.9, { arms: 'point', coat: '#1B2A3D', helmet: '#F6C453' })}
      <g transform="translate(346 72)"><circle r="26" fill="#F6C453" stroke="#101820" stroke-width="4"/><text x="0" y="14" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="42" fill="#101820">?</text></g>`,

    'vpp-fan': () => `
      <rect width="400" height="300" fill="#E2F5F1"/>
      <rect x="0" y="252" width="400" height="48" fill="#BFE3DC"/><path d="M0 252h400" stroke="#101820" stroke-width="4"/>
      <g transform="translate(112 70)">
        <path d="M-14 50 110 -6 234 50Z" fill="#E5482D" stroke="#101820" stroke-width="5"/>
        <rect x="0" y="50" width="220" height="150" fill="#FFF9EC" stroke="#101820" stroke-width="5"/>
        <rect x="14" y="112" width="56" height="88" fill="#E2F5F1" stroke="#101820" stroke-width="5"/>
        <rect x="166" y="74" width="54" height="50" fill="#E2F5F1" stroke="#101820" stroke-width="5"/>
        <path d="M166 99h54M193 74v50" stroke="#101820" stroke-width="3"/>
      </g>
      <g transform="translate(84 196)">
        <circle r="42" fill="#F6C453" stroke="#101820" stroke-width="6"/>
        <g class="fan-spin"><path d="M0 -30 C10 -12 26 -8 30 4 C14 10 8 20 0 30 C-8 18 -24 12 -30 4 C-16 -2 -8 -14 0 -30Z" fill="#1B2A3D"/><path d="M0 -30 C-10 -12 -26 -8 -30 4 C-14 10 -8 20 0 30 C8 18 24 12 30 4 C16 -2 8 -14 0 -30Z" fill="#1B2A3D" transform="rotate(90)"/></g>
        <circle r="9" fill="#E5482D" stroke="#101820" stroke-width="4"/>
      </g>
      <g fill="none" stroke="#2F6FED" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="air-in">
        <path d="M130 182h50"/><path d="m168 170 12 12-12 12"/>
        <path d="M130 214h62"/><path d="m180 202 12 12-12 12"/>
      </g>
      <g fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round" class="air-out"><path d="M286 96q28 -18 52 -2"/><path d="m328 86 12 6-8 11"/></g>
      <g fill="#8C97A6" opacity=".55" class="smoke-out"><ellipse cx="290" cy="84" rx="22" ry="12"/><ellipse cx="322" cy="70" rx="18" ry="10"/></g>
      <g transform="translate(310 224)"><rect x="-50" y="-20" width="100" height="40" rx="20" fill="#0E9384"/><text x="0" y="7" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="26" fill="#FFFFFF">VPP +</text></g>`,

    'extract-fan': () => `
      <rect width="400" height="300" fill="#FEF4DC"/>
      <rect x="0" y="252" width="400" height="48" fill="#F1DDB0"/><path d="M0 252h400" stroke="#101820" stroke-width="4"/>
      <g transform="translate(112 70)">
        <path d="M-14 50 110 -6 234 50Z" fill="#D98E04" stroke="#101820" stroke-width="5"/>
        <rect x="0" y="50" width="220" height="150" fill="#FFF9EC" stroke="#101820" stroke-width="5"/>
        <rect x="14" y="112" width="50" height="88" fill="#FEF4DC" stroke="#101820" stroke-width="5"/>
        <rect x="166" y="74" width="54" height="50" fill="#FEF4DC" stroke="#101820" stroke-width="5"/>
        <path d="M166 99h54M193 74v50" stroke="#101820" stroke-width="3"/>
      </g>
      <g fill="#8C97A6" opacity=".55"><ellipse cx="166" cy="166" rx="24" ry="14"/><ellipse cx="204" cy="148" rx="28" ry="16"/><ellipse cx="244" cy="166" rx="22" ry="14"/></g>
      <g fill="none" stroke="#2F6FED" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="air-in">
        <path d="M40 180h54"/><path d="m84 168 12 12-12 12"/><path d="M40 214h70"/><path d="m100 202 12 12-12 12"/>
      </g>
      <g fill="none" stroke="#8C97A6" stroke-width="5" stroke-linecap="round"><path d="M250 100h58"/><path d="m298 88 12 12-12 12"/></g>
      <g transform="translate(326 198)">
        <circle r="40" fill="#F6C453" stroke="#101820" stroke-width="6"/>
        <g class="fan-spin"><path d="M0 -28 C9 -12 24 -8 28 4 C13 9 8 18 0 28 C-8 17 -22 11 -28 4 C-15 -2 -8 -13 0 -28Z" fill="#1B2A3D"/><path d="M0 -28 C-9 -12 -24 -8 -28 4 C-13 9 -8 18 0 28 C8 17 22 11 28 4 C15 -2 8 -13 0 -28Z" fill="#1B2A3D" transform="rotate(90)"/></g>
        <circle r="8" fill="#E5482D" stroke="#101820" stroke-width="4"/>
      </g>
      <g transform="translate(312 244)"><rect x="-64" y="-18" width="128" height="36" rx="18" fill="#D98E04"/><text x="0" y="7" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="23" fill="#FFFFFF">EXTRACCIÓN −</text></g>`,

    'instructor-fan': () => `
      <rect width="400" height="300" fill="#F7F1E3"/>
      <circle cx="200" cy="150" r="128" fill="#0E9384" opacity=".12"/>
      <rect x="0" y="250" width="400" height="50" fill="#D9D2C3"/><path d="M0 250h400" stroke="#101820" stroke-width="4"/>
      ${person(128, 150, 0.98, { arms: 'point', coat: '#1B2A3D', helmet: '#E5482D', dark: '#B5321F', stripe: '#F6C453', smile: true })}
      <g transform="translate(310 176)">
        <rect x="-28" y="-30" width="56" height="56" rx="10" fill="#F6C453" stroke="#101820" stroke-width="5"/>
        <g class="fan-spin"><circle r="18" fill="none" stroke="#1B2A3D" stroke-width="4"/><path d="M0 -18V18M-18 0H18" stroke="#1B2A3D" stroke-width="4"/></g>
        <path d="M-20 26h40l-6 16h-28z" fill="#1B2A3D"/>
      </g>
      <g fill="none" stroke="#2F6FED" stroke-width="4" stroke-linecap="round"><path d="M252 160h20M252 180h20M252 200h20"/></g>
      <g transform="translate(286 54)"><rect x="-58" y="-22" width="116" height="44" rx="22" fill="#101820"/><text x="0" y="7" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="23" fill="#F6C453">FLUJO</text></g>`,

    'rope-join': () => `
      <rect width="400" height="300" fill="#EEEAFE"/>
      <g opacity=".35" fill="#7A5AF8"><circle cx="40" cy="40" r="24"/><circle cx="360" cy="260" r="36"/></g>
      <path d="M0 112 C60 72 100 152 160 112 C190 92 200 100 214 128" fill="none" stroke="#E5482D" stroke-width="18" stroke-linecap="round"/>
      <path d="M400 192 C340 232 300 152 240 192 C214 210 204 198 188 170" fill="none" stroke="#2F6FED" stroke-width="18" stroke-linecap="round"/>
      <path d="M0 112 C60 72 100 152 160 112" fill="none" stroke="#FFB199" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>
      <path d="M400 192 C340 232 300 152 240 192" fill="none" stroke="#9DBBFF" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>
      <g transform="translate(200 150)"><circle r="38" fill="#F6C453" stroke="#101820" stroke-width="5"/><text x="0" y="18" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="54" fill="#101820">?</text></g>
      <g fill="#101820" opacity=".25"><circle cx="96" cy="228" r="6"/><circle cx="310" cy="78" r="6"/></g>`,

    'knot-table': () => `
      <rect width="400" height="300" fill="#F7F1E3"/>
      <rect x="0" y="0" width="400" height="14" fill="#7A5AF8"/>
      <g transform="translate(26 40)">
        <rect width="164" height="222" rx="18" fill="#FFFFFF" stroke="#D9D2C3" stroke-width="3"/>
        <rect x="0" y="0" width="164" height="12" rx="6" fill="#E5482D"/>
        <text x="82" y="56" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="30" fill="#101820">PESCADOR</text>
        <text x="82" y="86" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="30" fill="#101820">DOBLE</text>
        <g transform="translate(82 132)" fill="none" stroke="#E5482D" stroke-width="9" stroke-linecap="round"><path d="M-46 -8 C-20 -34 20 -34 46 -8 C20 18 -20 18 -46 -8Z"/><path d="M-46 8 C-20 -18 20 -18 46 8 C20 34 -20 34 -46 8Z"/></g>
        <text x="82" y="198" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="36" fill="#E5482D">−41%</text>
      </g>
      <g transform="translate(210 40)">
        <rect width="164" height="222" rx="18" fill="#FFFFFF" stroke="#D9D2C3" stroke-width="3"/>
        <rect x="0" y="0" width="164" height="12" rx="6" fill="#2F6FED"/>
        <text x="82" y="56" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="30" fill="#101820">OCHO DE</text>
        <text x="82" y="86" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="30" fill="#101820">UNIÓN</text>
        <g transform="translate(82 132)" fill="none" stroke="#2F6FED" stroke-width="9" stroke-linecap="round"><path d="M-42 -10 C-20 -36 0 -20 0 0 C0 20 -20 36 -42 10"/><path d="M42 -10 C20 -36 0 -20 0 0 C0 20 20 36 42 10"/><path d="M-20 -26V26M20 -26V26"/></g>
        <text x="82" y="198" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="36" fill="#2F6FED">−55%</text>
      </g>`,

    'knot-anchor': () => `
      <rect width="400" height="300" fill="#1B2A3D"/>
      <g fill="#F7F1E3" opacity=".14"><circle cx="34" cy="34" r="2"/><circle cx="366" cy="42" r="2"/><circle cx="40" cy="266" r="2"/><circle cx="360" cy="264" r="2"/></g>
      <rect x="36" y="36" width="328" height="38" rx="8" fill="#8A5A36" stroke="#101820" stroke-width="5"/>
      <path d="M64 74v16M336 74v16" stroke="#101820" stroke-width="8" stroke-linecap="round"/>
      <path d="M200 74 C160 74 160 116 200 116 C240 116 240 158 200 158 C160 158 160 200 200 200 C240 200 240 242 200 242 L200 300" fill="none" stroke="#F6C453" stroke-width="18" stroke-linecap="round"/>
      <path d="M200 74 C160 74 160 116 200 116 C240 116 240 158 200 158 C160 158 160 200 200 200 C240 200 240 242 200 242 L200 300" fill="none" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 14"/>
      <g transform="translate(200 162)"><circle r="30" fill="#0E1621" stroke="#F6C453" stroke-width="5"/><path d="m-12 0 9 10 16-19" fill="none" stroke="#0E9384" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g transform="translate(286 118) rotate(14)"><rect x="-44" y="-14" width="88" height="28" rx="14" fill="#E5482D" stroke="#101820" stroke-width="4"/><text x="0" y="6" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="20" fill="#FFFFFF">−37/40%</text></g>`,

    'instructor-knot': () => `
      <rect width="400" height="300" fill="#EEEAFE"/>
      <circle cx="200" cy="150" r="126" fill="#7A5AF8" opacity=".14"/>
      <rect x="0" y="250" width="400" height="50" fill="#D9D0F7"/><path d="M0 250h400" stroke="#101820" stroke-width="4"/>
      ${person(136, 150, 0.98, { arms: 'point', coat: '#1B2A3D', helmet: '#7A5AF8', dark: '#5B3FD6', stripe: '#F6C453' })}
      <path d="M206 90 C250 90 280 110 310 150 C280 190 250 210 206 210" fill="none" stroke="#E5482D" stroke-width="16" stroke-linecap="round"/>
      <path d="M206 90 C250 90 280 110 310 150 C280 190 250 210 206 210" fill="none" stroke="#FFB199" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 14"/>
      <g transform="translate(316 150)"><circle r="30" fill="#F6C453" stroke="#101820" stroke-width="5"/><path d="m-12 0 9 10 16-19" fill="none" stroke="#101820" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`,

    'collapse': () => `
      <rect width="400" height="300" fill="#F7F1E3"/>
      <rect x="0" y="236" width="400" height="64" fill="#D9D2C3"/><path d="M0 236h400" stroke="#101820" stroke-width="4"/>
      <g transform="translate(36 236)">
        <rect x="0" y="-44" width="200" height="44" rx="22" fill="#1B2A3D" stroke="#101820" stroke-width="4"/>
        <rect x="26" y="-36" width="18" height="28" fill="#F6C453"/>
        <circle cx="208" cy="-22" r="27" fill="#E8B48A" stroke="#101820" stroke-width="4"/>
        <path d="M186 -42q22 -24 44 0z" fill="#101820"/>
        <path d="M200 -24q5 4 10 0" fill="none" stroke="#101820" stroke-width="3" stroke-linecap="round"/>
        <path d="M202 -10q7 -4 13 1" fill="none" stroke="#8C4A36" stroke-width="3" stroke-linecap="round"/>
      </g>
      ${person(304, 152, 0.95, { arms: 'up', coat: '#E5482D', helmet: '#F6C453', dark: '#D99A1C', stripe: '#F7F1E3', smile: false })}
      <g transform="translate(296 42)"><circle r="30" fill="#E5482D" stroke="#101820" stroke-width="4"/><text x="0" y="10" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="34" fill="#FFFFFF">116</text></g>
      <g fill="none" stroke="#E5482D" stroke-width="4" stroke-linecap="round"><path d="M258 30q-14 -16 -6 -34"/><path d="M334 30q14 -16 6 -34"/></g>`,

    'call-116': () => `
      <rect width="400" height="300" fill="#101820"/>
      <g opacity=".25" fill="#E5482D"><circle cx="0" cy="300" r="150"/><circle cx="400" cy="0" r="140"/></g>
      <g transform="translate(130 150)">
        <rect x="-78" y="-120" width="156" height="240" rx="28" fill="#F7F1E3" stroke="#101820" stroke-width="7"/>
        <rect x="-64" y="-102" width="128" height="184" rx="14" fill="#E5482D"/>
        <text x="0" y="-24" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="34" fill="#FFF3C4">LLAMA AL</text>
        <text x="0" y="46" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="86" fill="#FFFFFF">116</text>
        <circle cx="0" cy="100" r="9" fill="#F7F1E3"/>
      </g>
      <g transform="translate(300 150)">
        <path d="M0 -70 C-30 -40 -30 20 0 54 C30 20 30 -40 0 -70Z" fill="#E5482D"/>
        <path d="M0 -44 C-14 -26 -14 6 0 26 C14 6 14 -26 0 -44Z" fill="#F7F1E3" opacity=".9"/>
        <g fill="none" stroke="#F6C453" stroke-width="5" stroke-linecap="round"><path d="M-42 -50q-26 44 0 90"/><path d="M42 -50q26 44 0 90"/></g>
        <text x="0" y="102" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="26" fill="#F6C453">100-120/min</text>
      </g>`,

    'cpr': () => `
      <rect width="400" height="300" fill="#E2F5F1"/>
      <rect x="0" y="238" width="400" height="62" fill="#BFE3DC"/><path d="M0 238h400" stroke="#101820" stroke-width="4"/>
      <g transform="translate(40 238)">
        <rect x="0" y="-48" width="230" height="48" rx="24" fill="#1B2A3D" stroke="#101820" stroke-width="4"/>
        <rect x="32" y="-40" width="20" height="32" fill="#F6C453"/><rect x="78" y="-40" width="20" height="32" fill="#F6C453"/>
        <circle cx="238" cy="-24" r="28" fill="#E8B48A" stroke="#101820" stroke-width="4"/>
        <path d="M214 -44q24 -26 48 0z" fill="#101820"/>
      </g>
      <g transform="translate(210 110)">
        <path d="M-38 -64 C-38 -86 0 -86 0 -64 L0 -4 L-38 -4Z" fill="#E5482D" stroke="#101820" stroke-width="5"/>
        <path d="M0 -64 C0 -86 38 -86 38 -64 L38 -4 L0 -4Z" fill="#F6C453" stroke="#101820" stroke-width="5"/>
        <circle cx="0" cy="-64" r="24" fill="#E8B48A" stroke="#101820" stroke-width="4"/>
        <path d="M-22 -82q22 -24 44 0z" fill="#0E9384" stroke="#101820" stroke-width="4"/>
        <path d="M-14 -62q5 4 10 0M6 -62q5 4 10 0" fill="none" stroke="#101820" stroke-width="3" stroke-linecap="round"/>
        <path d="M-30 -2 C-54 8 -54 44 -34 54 L-14 54 L-14 -2Z" fill="#E5482D" stroke="#101820" stroke-width="5"/>
        <path d="M30 -2 C54 8 54 44 34 54 L14 54 L14 -2Z" fill="#F6C453" stroke="#101820" stroke-width="5"/>
        <circle cx="0" cy="58" r="24" fill="#E8B48A" stroke="#101820" stroke-width="4"/>
        <path d="M-18 58h36M0 40v36" stroke="#101820" stroke-width="5" stroke-linecap="round"/>
        <g fill="none" stroke="#E5482D" stroke-width="4" stroke-linecap="round"><path d="M-62 34q-8 16 0 32"/><path d="M62 34q8 16 0 32"/></g>
      </g>
      <g transform="translate(332 62)"><circle r="30" fill="#E5482D" stroke="#101820" stroke-width="4"/><text x="0" y="10" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="30" fill="#FFFFFF">100</text></g>
      <text x="332" y="114" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="22" fill="#101820">por minuto</text>`,

    'thumbs-up': () => `
      <rect width="400" height="300" fill="#FCE8F0"/>
      <circle cx="200" cy="150" r="130" fill="#D4447C" opacity=".12"/>
      <rect x="0" y="250" width="400" height="50" fill="#F3C7D8"/><path d="M0 250h400" stroke="#101820" stroke-width="4"/>
      ${person(142, 150, 0.98, { arms: 'point', coat: '#1B2A3D', helmet: '#D4447C', dark: '#A82F5C', stripe: '#F6C453' })}
      <g transform="translate(300 150)">
        <path d="M-18 40 C-30 18 -34 -2 -22 -16 C-12 -28 0 -16 0 0 L0 -44 C0 -62 24 -62 24 -44 L24 4 C38 -6 52 6 44 22 L30 48 C22 62 4 64 -6 56Z" fill="#E8B48A" stroke="#101820" stroke-width="5" stroke-linejoin="round"/>
        <path d="M0 0h24M-8 28q18 8 36 -4" fill="none" stroke="#101820" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g transform="translate(316 62)"><path d="M-38 0h16l10 -22 14 34 12 -22h24" fill="none" stroke="#E5482D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`,

    'vpp-diagram': () => ``
  };

  window.comicScene = function (id) {
    return `<svg class="comic-svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(scenes[id] || (() => '<rect width="400" height="300" fill="#F7F1E3"/>'))()}</svg>`;
  };
})();
