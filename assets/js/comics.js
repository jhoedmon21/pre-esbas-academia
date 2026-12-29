/* Historietas — una por módulo, 4 paneles cada una */
window.COMICS = [
  {
    id: 'c1', moduleId: 'm1', title: 'La cuna del bomberismo', subtitle: 'Roma, siglo I a.C.',
    panels: [
      { art: 'roma-fire', caption: 'Roma, año 64 d.C. La ciudad arde.', bubble: { text: '¡Roma arde!', pos: 'tl' } },
      { art: 'vigiles-chain', caption: 'Augusto crea a los vigiles: al inicio, 600 esclavos.', bubble: { text: '¡Agua! ¡Pásala!', pos: 'tr' } },
      { art: 'cohorts', caption: 'Tras la reorganización: 10,000 hombres en 10 cohortes.', bubble: { text: '¡10 cohortes!', pos: 'tl' } },
      { art: 'roma-cuna', caption: 'Roma: la cuna del bomberismo mundial.', bubble: { text: 'Sifones, escaleras y cubos', pos: 'bl' } }
    ]
  },
  {
    id: 'c2', moduleId: 'm2', title: 'El golpe de ariete', subtitle: 'Cierra despacio, cuida tu manguera',
    panels: [
      { art: 'hose-fire', caption: 'Incendio controlado. La línea trabaja a presión.', bubble: { text: '¡Abrir pitón!', pos: 'tr' } },
      { art: 'nozzle-slam', caption: 'Un cierre abrupto hace vibrar la manguera.', bubble: { text: '¡Nunca lo cierres de golpe!', pos: 'bl' } },
      { art: 'water-hammer', caption: 'El golpe de ariete viaja por la manguera y puede dañarla.', bubble: { text: 'Onda de presión', pos: 'tl' } },
      { art: 'hose-calm', caption: 'Cerrar despacio protege la manguera, los embones y a ti.', bubble: { text: 'Cierra despacio', pos: 'tr' } }
    ]
  },
  {
    id: 'c3', moduleId: 'm3', title: 'El ángel de la guarda', subtitle: 'EOSTI, HUD y PASS en acción',
    panels: [
      { art: 'smoke-room', caption: 'Humo denso. Cero visibilidad. El HUD sigue visible.', bubble: { text: 'No veo nada...', pos: 'tl' } },
      { art: 'pass-fall', caption: 'El bombero cae. Si no se mueve entre 20 y 30 segundos...', bubble: { text: 'bip... bip...', pos: 'tr' } },
      { art: 'pass-alarm', caption: 'Pre-alarma y alarma completa: más de 95 dB y luces LED.', bubble: { text: '¡PASS activado!', pos: 'bl' } },
      { art: 'mayday-found', caption: 'El PASS habla a los demás: “¡Encuéntralo ahora!”.', bubble: { text: '¡MAYDAY! ¡Lo encontré!', pos: 'tr' } }
    ]
  },
  {
    id: 'c4', moduleId: 'm4', title: 'Mover el humo', subtitle: 'Presión positiva vs. extracción',
    panels: [
      { art: 'house-smoke', caption: 'La estructura está llena de humo. ¿Dónde pongo el ventilador?', bubble: { text: '¿Entrada o salida?', pos: 'tr' } },
      { art: 'vpp-fan', caption: 'VPP: el ventilador inyecta aire en la entrada y empuja el humo hacia la salida.', bubble: { text: 'VPP: empuja', pos: 'tr' } },
      { art: 'extract-fan', caption: 'Extracción: el extractor succiona el humo desde la salida.', bubble: { text: 'Extracción: jala', pos: 'tl' } },
      { art: 'instructor-fan', caption: 'Coordina siempre con extinción y búsqueda y rescate.', bubble: { text: 'Primero entiende el flujo', pos: 'tr' } }
    ]
  },
  {
    id: 'c5', moduleId: 'm5', title: 'El nudo que aguanta', subtitle: 'Cada nudo resta resistencia',
    panels: [
      { art: 'rope-join', caption: 'Unir dos cuerdas no es unirlas de cualquier forma.', bubble: { text: '¿Así nomás?', pos: 'tr' } },
      { art: 'knot-table', caption: 'Pescador doble: −41%. Ocho de unión: −55%.', bubble: { text: 'Elige según la maniobra', pos: 'bl' } },
      { art: 'knot-anchor', caption: 'Ocho doble: anclaje seguro, −37 a −40%.', bubble: { text: 'Bien alineado', pos: 'tr' } },
      { art: 'instructor-knot', caption: 'Fácil de hacer, fácil de deshacer... y bien ejecutado.', bubble: { text: 'El nudo correcto salva', pos: 'tr' } }
    ]
  },
  {
    id: 'c6', moduleId: 'm6', title: 'Los primeros 60 segundos', subtitle: 'RCP solo con las manos',
    panels: [
      { art: 'collapse', caption: 'La persona no responde y no respira.', bubble: { text: '¡Llama al 116!', pos: 'tr' } },
      { art: 'call-116', caption: 'Llama al 116 y comienza compresiones en el centro del pecho.', bubble: { text: '100-120 por minuto', pos: 'tr' } },
      { art: 'cpr', caption: 'Fuertes, rápidas y sin pausa hasta que llegue ayuda o un relevo.', bubble: { text: '¡No te detengas!', pos: 'tr' } },
      { art: 'thumbs-up', caption: 'Tus manos pueden sostener una vida.', bubble: { text: 'Tus manos sostienen', pos: 'tr' } }
    ]
  }
];
