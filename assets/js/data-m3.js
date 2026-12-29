/* Módulo 03 — Equipo de protección respiratoria (EPRA / SCBA) */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([{
  id: 'm3',
  num: '03',
  title: 'Equipo de protección respiratoria (EPRA / SCBA)',
  shortTitle: 'EPRA / SCBA',
  subtitle: 'Tu aire, tus alarmas y tu vida: el equipo que te permite entrar',
  description: 'Comprende cómo funciona el equipo de respiración autónoma, cómo leer sus alarmas y cómo inspeccionarlo, mantenerlo y almacenarlo para que nunca te deje solo.',
  minutes: 42,
  color: '#2F6FED',
  tint: '#E8F0FE',
  icon: 'scba',
  pages: 'pp. 90-108',
  quiz: { count: 8, minutes: 10, pass: 70 },
  lessons: [
    {
      id: 'm3l1',
      title: '¿Qué es el EPRA y para qué sirve?',
      short: 'Qué es el EPRA',
      minutes: 4,
      pages: 'pp. 90-91',
      lead: 'El EPRA es un dispositivo diseñado para proporcionar aire respirable en ambientes peligrosos donde la atmósfera puede ser tóxica, tener deficiencia de oxígeno o contener contaminantes. Es tu burbuja de aire limpio dentro del infierno.',
      blocks: [
        { t: 'h', text: 'Características principales' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Autonomía', title: 'No depende del entorno', html: 'Lleva su propio suministro de aire comprimido a alta presión (por ejemplo, 2216 o 4500 psi). No filtra el aire del ambiente: te entrega aire limpio desde un cilindro.' },
          { tag: 'Control', title: 'Regulador y máscara', html: 'Un regulador y una máscara facial controlan el flujo de aire y permiten una respiración segura.' },
          { tag: 'Transporte', title: 'Arnés y exhalación', html: 'El arnés facilita el transporte del cilindro y la válvula de exhalación elimina el aire exhalado.' },
          { tag: 'Uso', title: 'Dónde se emplea', html: 'Bomberos en incendios estructurales, trabajadores en espacios confinados (silos, alcantarillas, túneles), rescatistas con gases tóxicos y personal de industrias químicas y mineras.' }
        ]},
        { t: 'callout', variant: 'warn', title: 'Precaución: aire caliente', html: 'Respirar aire caliente puede lesionar las vías respiratorias. La lesión es más grave si el aire está húmedo y pasa entre <strong>49 °C y 54 °C</strong>: puede causar disminución de la presión arterial, falla circulatoria y edema laríngeo, con riesgo de muerte por asfixia.' },
        { t: 'callout', variant: 'warn', title: 'No te retires la máscara en la fase de remoción', html: 'Durante la remoción los niveles de monóxido de carbono son extremadamente altos debido a la combustión incompleta. Mantén el equipo puesto hasta estar en una zona segura.' }
      ],
      check: {
        q: '¿Qué contiene el cilindro del EPRA/SCBA?',
        options: ['Oxígeno puro', 'Aire respirable comprimido', 'Aire filtrado del ambiente', 'Una mezcla de gases inertes'],
        answer: 1,
        explain: 'El cilindro contiene aire respirable comprimido, no oxígeno puro. Es un error común y peligroso pensar lo contrario. El equipo es autónomo: no depende del aire del entorno.'
      }
    },
    {
      id: 'm3l2',
      title: 'Componentes y el viaje del aire',
      short: 'Componentes y presión',
      minutes: 6,
      pages: 'pp. 91-94',
      lead: 'El SCBA funciona como el sistema de agua de una ciudad, pero al revés y en miniatura: lleva aire desde una botella a muy alta presión hasta tus pulmones, de forma segura y controlada.',
      blocks: [
        { t: 'diagram', name: 'scbaFlow', caption: 'Del cilindro a los pulmones: el aire baja de presión en dos etapas.' },
        { t: 'steps', items: [
          { title: '1. Cilindro de aire comprimido', html: 'Puede ser de aluminio, fibra de carbono o compuesto. Es el reservorio. No contiene oxígeno puro. Presiones típicas: <strong>2216 psi</strong> (baja), <strong>4500 psi</strong> o incluso <strong>5500 psi</strong> (alta).' },
          { title: '2. Regulador de primera etapa', html: 'Conectado a la válvula del cilindro, reduce los miles de psi a una presión intermedia de <strong>100 a 150 psi</strong>. Funciona igual con el cilindro lleno o casi vacío.' },
          { title: '3. Válvula de demanda (segunda etapa)', html: 'Va en la máscara. Reduce la presión intermedia a una presión apenas superior a la atmosférica y entrega aire solo cuando inhalas. También se le llama regulador a demanda.' },
          { title: '4. Mangueras, máscara y arnés', html: 'Las mangueras llevan el aire entre etapas. La máscara sella el rostro y protege ojos y vías respiratorias. El arnés sostiene el cilindro de forma ergonómica.' },
          { title: '5. Manómetro y alarmas', html: 'El manómetro indica la presión restante; algunos modelos digitales muestran volumen. Las alarmas auditivas y visuales advierten el aire bajo y la inmovilidad.' }
        ]},
        { t: 'compare', left: { title: 'Cilindro de baja presión', tone: 'gold', items: ['Generalmente 2216 psi.', 'Cilindros de aluminio, más pesados.', 'Comunes en equipos más antiguos o usos específicos.', 'EOSTI aproximada: 730 psi.'] }, right: { title: 'Cilindro de alta presión', tone: 'azure', items: ['Generalmente 4500 o 5500 psi.', 'Aluminio reforzado con fibra de carbono o compuestos.', 'Más ligeros; estándar moderno en bomberos.', 'EOSTI aproximada: 1485 psi (para 4500 psi).'] } },
        { t: 'h', text: 'Presión positiva: un seguro de vida' },
        { t: 'p', html: 'Los equipos modernos mantienen siempre una presión ligeramente superior a la del ambiente dentro de la máscara. Si el sello se pierde por un golpe o un movimiento brusco, el aire limpio sale hacia afuera e impide que el humo tóxico y los gases calientes entren. Por eso la prueba de ajuste y el afeitado correcto son obligatorios.' },
        { t: 'callout', variant: 'key', title: 'Regla de oro del manómetro', html: 'Siempre debes saber cuánto aire tienes. La revisión antes de cada uso debe confirmar que el cilindro esté lleno. Si le falta incluso un 10%, se cambia: no se aceptan cilindros “casi llenos”.' }
      ],
      check: {
        q: '¿A qué presión reduce el regulador de primera etapa el aire que viene del cilindro?',
        options: ['A 15-30 psi', 'A 100-150 psi', 'A 500-800 psi', 'A presión atmosférica directa'],
        answer: 1,
        explain: 'El regulador de primera etapa reduce los miles de psi del cilindro a una presión intermedia de aproximadamente 100 a 150 psi. La segunda etapa la reduce a una presión apenas superior a la atmosférica.'
      }
    },
    {
      id: 'm3l3',
      title: 'Alarmas: EOSTI, HUD y PASS',
      short: 'Alarmas EOSTI, HUD y PASS',
      minutes: 6,
      pages: 'pp. 94-97',
      lead: 'Un bombero que ignora su alarma de aire bajo es un peligro para sí mismo y para todo su equipo. Estas tres alarmas tienen mensajes distintos: aprende a escucharlas.',
      blocks: [
        { t: 'h', text: '1. EOSTI: alarma de aire bajo' },
        { t: 'p', html: 'El <strong>EOSTI</strong> (End-of-Service-Time Indicator) es la alarma principal. La norma NFPA actual exige que se active cuando al cilindro le queda el <strong>33%</strong> de su presión de servicio. El estándar antiguo era del 25%; los equipos modernos avisan antes.' },
        { t: 'facts', items: [
          { v: '33%', l: 'del cilindro', s: 'nivel de activación EOSTI' },
          { v: '1485 psi', l: 'en cilindro de 4500', s: 'aproximadamente' },
          { v: '730 psi', l: 'en cilindro de 2216', s: 'aproximadamente' },
          { v: '¡SAL AHORA!', l: 'mensaje', s: 'el aire de reserva es para evacuar' }
        ]},
        { t: 'p', html: 'La alarma tiene un timbre o campana neumática con sonido agudo y constante, imposible de ignorar incluso en el caos de un incendio. Ese aire de reserva no es para seguir trabajando: es tu margen de seguridad para evacuar. Lo obligatorio es no encontrarse dentro de una estructura al momento de activación de las alarmas de baja presión.' },
        { t: 'h', text: '2. HUD: información en tu campo visual' },
        { t: 'p', html: 'El <strong>Heads-Up Display</strong> es un sistema de luces LED montado dentro de la máscara, en el campo de visión periférico. Te da información constante sin que tengas que soltar tus herramientas para buscar el manómetro.' },
        { t: 'h', text: '3. PASS: tu ángel de la guarda electrónico' },
        { t: 'p', html: 'El <strong>PASS</strong> (Personal Alert Safety System) grita pidiendo ayuda cuando tú no puedes hacerlo. Imagina que estás dentro de una estructura, el humo es denso, no ves nada, te desorientas y caes. Tu radio se dañó. ¿Cómo avisas a tu equipo? El PASS lo hace por ti.' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Modo automático', title: 'Sensor de movimiento', html: 'Los equipos modernos (i-PASS) lo activan al abrir la válvula del cilindro. Si no detecta movimiento durante <strong>20 a 30 segundos</strong>, emite una pre-alarma con sonido creciente. Si no te mueves, pasa a alarma completa: sonido penetrante de <strong>más de 95 dB</strong> y luces LED brillantes.' },
          { tag: 'Modo manual', title: 'Botón de pánico', html: 'Si estás consciente y en problemas (te perdiste, te quedaste sin aire, sufres una emergencia médica), presiona el botón rojo o amarillo para activar la misma alarma completa y guiar a tus rescatadores.' }
        ]},
        { t: 'compare', left: { title: 'EOSTI: habla contigo', tone: 'ember', items: ['Se activa al 33% de la presión.', 'Mensaje: “Tu aire se está acabando”.', 'Orden: EVACÚA AHORA.', 'El aire restante es para salir, no para seguir trabajando.'] }, right: { title: 'PASS: habla a los demás', tone: 'azure', items: ['Se activa por inmovilidad (20-30 s) o manualmente.', 'Mensaje: “El portador está inmóvil o en pánico”.', 'Orden: ENCUÉNTRALO AHORA.', 'Cuando suena un PASS completo, la prioridad absoluta es localizar al bombero caído: ¡MAYDAY!'] } },
        { t: 'callout', variant: 'warn', title: 'No las confundas', html: 'La alarma de aire bajo te dice a ti que te vas a quedar sin aire. El PASS les dice a los demás que estás inmóvil o en peligro. Nunca ignores la tuya ni la de un compañero.' }
      ],
      check: {
        q: 'En un cilindro de 4500 psi, ¿a qué presión aproximada se activa la alarma EOSTI?',
        options: ['730 psi', '1125 psi', '1485 psi', '2250 psi'],
        answer: 2,
        explain: 'La alarma EOSTI se activa al 33% de la presión de servicio. El 33% de 4500 psi es aproximadamente 1485 psi. En un cilindro de 2216 psi se activa alrededor de 730 psi.'
      }
    },
    {
      id: 'm3l4',
      title: 'Inspección del SCBA antes y después de usar',
      short: 'Inspección del SCBA',
      minutes: 6,
      pages: 'pp. 97-99',
      lead: 'La inspección no es un trámite: es la diferencia entre un equipo confiable y una falla en el peor momento. Sigue esta lista en orden y registra lo que encuentres.',
      blocks: [
        { t: 'steps', items: [
          { title: '1. Presión del cilindro', html: 'Cilindro cargado al 100% (mínimo 90% aceptable). Si está por debajo del 90%, recarga o reemplaza. Confirma la lectura en el manómetro analógico o en el HUD digital.' },
          { title: '2. Inspección visual del cilindro', html: 'Busca golpes, abolladuras, rayaduras profundas, corrosión o burbujas en la pintura y revisa el collar y la válvula. Si hay daño estructural, el equipo queda fuera de servicio.' },
          { title: '3. Prueba de fugas', html: 'Abre lentamente la válvula del cilindro y escucha silbidos. Si es necesario, aplica agua jabonosa en válvula, mangueras y reguladores. Si aparecen burbujas, verifica, aprieta o reporta la fuga.' },
          { title: '4. Regulador y válvula de demanda', html: 'Conecta el regulador a la máscara. Inhala: debe entregar flujo constante. Suelta: debe cerrar correctamente. Verifica que entregue aire solo a demanda y sin restricción.' },
          { title: '5. Máscara facial', html: 'Visor sin grietas, rayaduras ni deformaciones; arneses elásticos funcionales; válvulas de inhalación y exhalación limpias. Haz la prueba de sello: bloquea la entrada de aire e inhala; la máscara debe quedar adherida al rostro.' },
          { title: '6. Arnés y correas', html: 'Correas completas, sin cortes, quemaduras ni daños; cierres, broches y hebillas funcionales; ajuste ergonómico y cómodo al portador.' },
          { title: '7. Manómetro, alarmas, HUD y PASS', html: 'El manómetro debe coincidir con la presión del cilindro. Verifica alarmas auditivas y visuales, activación de EOSTI al 33%, luces del HUD y funcionamiento del PASS: automático al abrir la válvula, por inmovilidad (pre-alarma y alarma total) y manual con el botón de pánico. Comprueba sonido (>95 dB) y luces estroboscópicas.' },
          { title: '8. Limpieza y daños posteriores al uso', html: 'Retira suciedad, polvo y hollín con paño húmedo y soluciones recomendadas (no abrasivas ni alcohólicas). Seca al aire, a la sombra y sin fuentes de calor. Revisa señales de calor extremo, deformaciones o fugas y regístralas.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Recarga y prueba hidrostática', html: 'Si la presión es menor al 90% o el equipo se utilizó, llévalo a recarga según protocolo. Antes de recargar, inspecciona el cilindro y confirma que tenga la prueba hidrostática vigente (cada 5 años aproximadamente en acero/aluminio).' }
      ],
      check: {
        q: 'Al aplicar agua jabonosa en las conexiones del SCBA se forman burbujas. ¿Qué significa?',
        options: ['Que el regulador está calibrado', 'Que existe una fuga que debe verificarse, ajustarse o reportarse', 'Que el cilindro está lleno', 'Que la presión positiva funciona correctamente'],
        answer: 1,
        explain: 'Las burbujas indican una fuga de aire. La prueba de fugas se hace abriendo lentamente la válvula y escuchando silbidos; el agua jabonosa ayuda a confirmar fugas en válvula, mangueras y reguladores.'
      }
    },
    {
      id: 'm3l5',
      title: 'Mantenimiento, almacenamiento y vida útil',
      short: 'Mantenimiento y almacenamiento',
      minutes: 7,
      pages: 'pp. 99-104',
      lead: 'Un SCBA bien mantenido es un socio confiable. Aquí verás las frecuencias clave, lo que nunca debes usar para limpiar y las condiciones correctas de almacenamiento.',
      blocks: [
        { t: 'h', text: 'Mantenimiento preventivo' },
        { t: 'table', headers: ['Tarea', 'Frecuencia', 'Puntos clave'], rows: [
          ['Limpieza y desinfección de máscara y mangueras', 'Después de cada uso o exposición a contaminantes', 'Agua tibia y detergente neutro; desinfectante aprobado de pH neutro; secado al aire. Nunca alcohol, cloro, solventes ni calor directo.'],
          ['Inspección detallada de componentes', 'Mensual y/o trimestral', 'Cilindro, reguladores de 1ra y 2da etapa, mangueras, máscara, PASS y HUD, baterías. Registrar cada revisión.'],
          ['Prueba hidrostática del cilindro', 'Acero/aluminio: cada 5 años. Compuestos: cada 3 o 5 años según fabricante', 'Taller certificado; presión aproximadamente 150% de la presión de trabajo; se evalúa integridad estructural y volumen.'],
          ['Reemplazo de componentes con vida útil limitada', 'Según manual; típicamente cada 1 a 3 años', 'Sellos O-ring, válvulas de inhalación/exhalación, cierres del arnés, bandas elásticas, baterías de PASS y HUD, filtros de admisión.'],
          ['Calibración de manómetro y alarmas', 'Anual o según fabricante', 'Banco de pruebas calibrado; verificar lectura real y simular EOSTI al 33%.'],
          ['Mantenimiento del PASS', 'Mensual y después de cada uso exigente', 'Funcionamiento automático y manual, baterías, limpieza exterior sin sumergir, señal sonora >95 dB y luces LED.']
        ]},
        { t: 'h', text: 'Mantenimiento correctivo' },
        { t: 'p', html: 'El mantenimiento correctivo identifica y repara fallas detectadas en la inspección rutinaria, durante el uso real o por reporte de comportamiento anómalo. Incluye diagnóstico técnico, pruebas funcionales, desinfección, recambio de partes y restauración a condición operativa según NFPA 1852. <strong>No se permiten reparaciones improvisadas.</strong> Si el daño compromete la estructura del cilindro o un elemento presurizado, el equipo se da de baja hasta la prueba o el reemplazo certificado. Se usan piezas originales o certificadas, instaladas por personal técnico capacitado, y se registra todo: fecha, número de serie, problema, acciones, partes cambiadas, firmas y resultados de pruebas.' },
        { t: 'h', text: 'Almacenamiento' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Ambiente', title: 'Temperatura y humedad', html: 'Temperatura recomendada: <strong>10 °C a 30 °C</strong>. Evita temperaturas extremas (menos de 0 °C o más de 50 °C). Humedad relativa menor al 60%. Evita la luz solar directa: los rayos UV degradan plásticos, goma y fibras textiles.' },
          { tag: 'Espacio', title: 'Limpio, seco y seguro', html: 'Libre de polvo, grasa, químicos o combustibles. No coloques los equipos directamente sobre el piso de cemento. Usa cajas, casilleros o estantes ventilados. Evita atmósferas corrosivas.' },
          { tag: 'Protección', title: 'Sin golpes ni apilamiento', html: 'Nunca pongas un SCBA sobre otro ni lo apoyes en posiciones inestables. Usa soportes específicos y protégelo de golpes, caídas, herramientas con filo y maquinaria.' },
          { tag: 'Cilindros', title: 'Llenos y vacíos separados', html: 'Etiqueta claramente “LLENOS” y “VACÍOS” y sepáralos físicamente. Los cilindros vacíos se guardan con una ligera presión interna de aproximadamente <strong>200 psi</strong> y la válvula cerrada, nunca completamente despresurizados con la válvula abierta.' },
          { tag: 'Acceso', title: 'Listo para emergencias', html: 'El SCBA debe ser rápida y fácilmente accesible, sin obstrucciones, con acceso directo y posibilidad de tomarlo con guantes. En vehículos, usar soportes certificados NFPA 1901 e inspeccionar semanalmente.' }
        ]},
        { t: 'callout', variant: 'warn', title: 'Nunca uses para limpiar', html: 'Alcohol, cloro, solventes, soluciones abrasivas o calor directo. Para la máscara y mangueras usa agua tibia, detergente neutro y desinfectante aprobado de pH neutro; seca al aire y a la sombra.' }
      ],
      check: {
        q: '¿Cuál es la condición recomendada de temperatura y humedad para almacenar un SCBA?',
        options: ['0 °C a 10 °C y humedad alta', '10 °C a 30 °C y humedad relativa menor al 60%', '30 °C a 50 °C y humedad relativa menor al 40%', 'Cualquier temperatura, siempre que esté en un armario'],
        answer: 1,
        explain: 'Se recomienda almacenar entre 10 °C y 30 °C, con humedad relativa menor al 60%, sin luz solar directa, en un lugar limpio y seco. Las temperaturas extremas dañan plásticos, sellos y manómetros.'
      }
    },
    {
      id: 'm3l6',
      title: 'Sistemas de suministro de aire auxiliar (SAR con escape)',
      short: 'SAR con escape',
      minutes: 5,
      pages: 'pp. 105-108',
      lead: 'El SAR con escape lleva aire desde una fuente remota a través de una manguera, y añade un cilindro pequeño para escapar si el suministro falla. Se usa cuando se necesita duración extendida con movilidad limitada.',
      blocks: [
        { t: 'p', html: 'Un <strong>SAR con escape</strong> (Supplied-Air Respirator) suministra aire respirable desde una fuente remota (compresor o cilindro estacionario) mediante una manguera conectada a una máscara o capucha. En caso de emergencia —corte del suministro o necesidad de evacuar— cuenta con un <strong>cilindro autónomo pequeño</strong> (escape bottle) que brinda aire suficiente para una salida segura.' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Fuente', title: 'Aire comprimido respirable', html: 'Compresor de aire grado respirable o cilindro estacionario de gran capacidad. Debe cumplir normas como ISO 8573-1, Clase 1.' },
          { tag: 'Manguera', title: 'Suministro flexible', html: 'Resistente a productos químicos, con conexiones seguras. Longitudes típicas de 10 a 100 metros según la aplicación.' },
          { tag: 'Regulador', title: 'Presión controlada', html: 'Puede estar en la fuente y/o en el usuario. Reduce la presión a niveles respirables seguros.' },
          { tag: 'Máscara o capucha', title: 'Sello hermético', html: 'Máscara con sello facial hermético o capucha positiva, ideal en atmósferas IDLH. Compatible con presión positiva.' },
          { tag: 'Escape', title: 'Cilindro de emergencia', html: 'Cilindro portátil con autonomía limitada de <strong>3 a 15 minutos</strong>, activado manual o automáticamente. Permite salir ante falla del suministro principal.' }
        ]},
        { t: 'p', html: 'Se aplica en espacios confinados (tanques, túneles, silos), limpieza química o desinfección industrial, industria petroquímica y mantenimiento en atmósferas tóxicas o no respirables, donde se necesita duración extendida pero la movilidad es limitada.' },
        { t: 'table', headers: ['Componente', 'Acción de mantenimiento preventivo', 'Frecuencia'], rows: [
          ['Fuente de aire', 'Inspección técnica del compresor, revisión de filtros y prueba de pureza del aire.', 'Trimestral o según fabricante'],
          ['Mangueras', 'Limpieza interna y externa; prueba de presión y resistencia a fugas.', 'Semestral'],
          ['Regulador', 'Calibración, limpieza y lubricación si corresponde.', 'Anual o según manual'],
          ['Máscara o capucha', 'Limpieza con solución desinfectante, secado al aire e inspección de válvulas.', 'Después de cada uso'],
          ['Sistema de escape', 'Verificación de presión y prueba funcional (si no es desechable); recarga si es necesario.', 'Mensual']
        ]},
        { t: 'callout', variant: 'warn', title: 'Mantenimiento correctivo', html: 'Las mangueras dañadas se reemplazan de inmediato: nunca se reparan con cintas o selladores. Los reguladores defectuosos se retiran de servicio y se envían a un centro autorizado. Los cilindros de escape con daños físicos, fugas o prueba hidrostática vencida se reemplazan.' }
      ],
      check: {
        q: '¿Cuánto dura aproximadamente el cilindro de escape de un SAR?',
        options: ['30 segundos a 1 minuto', '3 a 15 minutos', '30 a 60 minutos', '2 a 4 horas'],
        answer: 1,
        explain: 'El cilindro de escape del SAR es portátil y tiene una autonomía limitada de 3 a 15 minutos. Su función es permitir una salida segura si falla el suministro principal, no continuar trabajando.'
      }
    }
  ]
}]);
