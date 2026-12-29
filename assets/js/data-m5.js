/* Módulo 05 — Cuerdas, nudos e izamientos */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([{
  id: 'm5',
  num: '05',
  title: 'Cuerdas, nudos e izamientos',
  shortTitle: 'Cuerdas y nudos',
  subtitle: 'Una cuerda bien elegida, revisada y anudada puede sostener una vida',
  description: 'Estudia los tipos de cuerda, su inspección y conservación, los equipos de rescate, las familias de nudos, su pérdida de resistencia y las reglas para izar herramientas.',
  minutes: 42,
  color: '#7A5AF8',
  tint: '#EEEAFE',
  icon: 'rope',
  pages: 'pp. 118-146',
  quiz: { count: 8, minutes: 10, pass: 70 },
  lessons: [
    {
      id: 'm5l1',
      title: 'Cuerdas: tipos, materiales y construcción',
      short: 'Tipos y construcción',
      minutes: 6,
      pages: 'pp. 119-121',
      lead: 'En el CGBVP las cuerdas no se usan solo en rescate en desnivel: también en emergencias estructurales, rescates vehiculares e izamiento de materiales. Conocer su construcción te ayuda a elegir la cuerda correcta.',
      blocks: [
        { t: 'h', text: 'Dos usos, dos tipos' },
        { t: 'compare', left: { title: 'Cuerda de rescate', tone: 'violet', items: ['Su única función es sujetar a personas durante el rescate, la lucha contra incendios u otras actuaciones de emergencia, o durante entrenamientos.'] }, right: { title: 'Cuerda utilitaria', tone: 'gold', items: ['Se usa para cualquier situación que requiera cuerda, excepto el salvamento. Ejemplo: izar herramientas y equipos.'] } },
        { t: 'h', text: 'Materiales' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Fibra natural', title: 'Manila, sisal y algodón', html: 'Se fabrican con estas fibras, pero después de largas pruebas y evaluaciones <strong>ya no se aceptan para acciones de rescate</strong>. No se pueden limpiar bien porque no se puede usar agua.' },
          { tag: 'Fibra sintética', title: 'Resistencia y bajo mantenimiento', html: 'Tienen excelente resistencia al moho y a la descomposición, excelente fuerza y mantenimiento sencillo. Se limpian con agua fría y jabón suave.' }
        ]},
        { t: 'h', text: 'Características de fabricación' },
        { t: 'table', headers: ['Construcción', 'Cómo se forma', 'Característica clave'], rows: [
          ['<strong>Torcida</strong>', 'Se retuercen hilos para formar hebras; tres hebras retorcidas juntas forman la cuerda final.', 'Susceptible a la abrasión y a otros daños físicos.'],
          ['<strong>Trenzada</strong>', 'Hebras uniformemente entrelazadas.', 'Reduce o elimina la distorsión común de las cuerdas retorcidas; sujeta a abrasión directa y daños.'],
          ['<strong>Trenza sobre trenza (doble trenza)</strong>', 'Núcleo trenzado y manto trenzado.', 'Muy resistente. No resiste la abrasión tan bien como la kernmantle; la funda puede recorrerse a lo largo del núcleo.'],
          ['<strong>Núcleo y manto (kernmantle)</strong>', 'Funda o cubierta trenzada que cubre las hebras principales de carga.', 'Disponible en cuerdas dinámicas y estáticas.']
        ]},
        { t: 'h', text: 'Cuerdas de rescate: elongación' },
        { t: 'facts', items: [
          { v: '4%', l: 'Semi-estática', s: 'la elegida en la mayoría de incidentes de rescate; elasticidad baja sin romperse' },
          { v: '6%', l: 'Dinámica', s: 'para cuando existe posibilidad de una caída importante, por ejemplo en alpinismo' }
        ]},
        { t: 'callout', variant: 'key', title: 'Idea clave', html: 'La cuerda semi-estática es la opción habitual en rescate. La dinámica se reserva para escenarios con posibilidad de caída importante, porque absorbe energía con su elongación.' }
      ],
      check: {
        q: '¿Cuál es la elongación de la cuerda semi-estática?',
        options: ['2%', '4%', '6%', '10%'],
        answer: 1,
        explain: 'La cuerda semi-estática tiene una elongación de 4% y está diseñada para tener baja elasticidad sin romperse. La dinámica tiene 6% y se usa cuando hay posibilidad de una caída importante.'
      }
    },
    {
      id: 'm5l2',
      title: 'Inspección, limpieza y partes de la cuerda',
      short: 'Inspección y partes',
      minutes: 6,
      pages: 'pp. 121-124',
      lead: 'Una cuerda puede verse bien por fuera y estar dañada por dentro. La inspección combina vista y tacto, y se realiza después de cada uso.',
      blocks: [
        { t: 'h', text: 'Reglas generales de inspección' },
        { t: 'steps', items: [
          { title: 'Después de cada uso', html: 'Inspecciona todos los tipos de cuerda.' },
          { title: 'Vista y tacto', html: 'Inspecciona visualmente y con las manos. Busca fragmentos de cristal, trozos de metal o astillas de madera. Si encuentras alguno, la cuerda sale de servicio.' },
          { title: 'Cuerda torcida', html: 'Busca partes blandas, rígidas, frágiles o costrosas; áreas demasiado elásticas, cortes, incisiones, abrasiones o daños químicos. Desenlázala para revisar desperfectos internos. El mal olor puede indicar que una cuerda de manila se está pudriendo o tiene moho.' },
          { title: 'Cuerda trenzada', html: 'Revisa daños externos como quemaduras por calor, exceso de pelusa inusual y, con el tacto, bolas o deformidades permanentes.' },
          { title: 'Doble trenza', html: 'Revisa si el revestimiento se deslizó del núcleo. Si ocurrió, corta la punta, retira el exceso y quema la punta. Una reducción del diámetro puede indicar que el núcleo se rompió. Examina daños o desgaste del revestimiento.' },
          { title: 'Cuerda forrada (kernmantle)', html: 'El daño puede no ser obvio. Aplica una ligera tensión mientras buscas bultos, depresiones o partes blandas. Una parte blanda temporal puede deberse a nudos fuertes o dobleces agudos.' }
        ]},
        { t: 'h', text: 'Limpieza' },
        { t: 'p', html: 'Las cuerdas de <strong>fibra natural</strong> no se pueden limpiar bien porque no se puede usar agua. Las de <strong>fibra sintética</strong> se limpian con agua fría y jabón suave, que no las dañan.' },
        { t: 'h', text: 'Partes de una cuerda' },
        { t: 'cards', cols: 3, items: [
          { tag: 'A', title: 'Cabo muerto', html: 'La parte que se utiliza para izar, tirar o amarrar.' },
          { tag: 'B', title: 'Cabo corredizo', html: 'La parte que se utiliza para formar nudos. También se le llama extremo flojo.' },
          { tag: 'C', title: 'Parte fija', html: 'La parte que queda entre el cabo muerto y el nudo corredizo.' }
        ]},
        { t: 'callout', variant: 'warn', title: 'Retiro del servicio', html: 'Si encuentras vidrio, metal, astillas, cortes profundos, daños químicos o un núcleo roto, la cuerda no se “remienda”: se retira del servicio. Una cuerda no perdona un daño ignorado.' }
      ],
      check: {
        q: 'En una cuerda de doble trenza, ¿qué puede indicar una reducción del diámetro?',
        options: ['Que el núcleo se ha roto', 'Que la funda está nueva', 'Que el manto absorbió agua', 'Que la cuerda es dinámica'],
        answer: 0,
        explain: 'Una reducción del diámetro de la cuerda de doble trenza puede indicar que el núcleo se ha roto. También debe revisarse si el revestimiento se deslizó del núcleo.'
      }
    },
    {
      id: 'm5l3',
      title: 'Equipos de rescate con cuerdas',
      short: 'Equipos de rescate',
      minutes: 7,
      pages: 'pp. 125-135',
      lead: 'Además de la cuerda, el rescate requiere conectores, descendedores, bloqueadores, poleas, arneses, camillas y protección personal. Esta lección es un mapa del equipo: su uso y sus datos esenciales.',
      blocks: [
        { t: 'table', headers: ['Equipo', 'Uso principal', 'Datos clave'], rows: [
          ['<strong>Cordinos</strong>', 'Guiar a una víctima, deslizar frenos, tejer canastilla.', 'Diámetros de 4, 5, 6, 7 y 8 mm; poliamida.'],
          ['<strong>Cintas planas y tubulares</strong>', 'Anclajes y pulpo de canastilla.', 'Longitudes de 60, 80, 120 y 150 cm o más; poliéster o nailon; carga de rotura aproximada 22 kN.'],
          ['<strong>Conectores simétricos y asimétricos</strong>', 'Simétrico: posicionar poleas, bloqueadores y anticaídas. Asimétrico (forma de D): descensores y elementos de amarre.', 'Resistencia eje mayor 25 kN; eje menor 8 kN; gatillo abierto 7 kN. Bloqueo automático, a rosca o triple acción.'],
          ['<strong>Descensor ocho</strong>', 'Descenso y aseguramiento.', 'Aluminio forjado y acero.'],
          ['<strong>ID’S</strong>', 'Desplazamiento por cuerda y formación de sistemas.', 'Aluminio, acero y poliamida; 600 g aprox.; hasta 150 kg para una persona y 250 kg para dos; cuerda de 10 a 11,5 mm.'],
          ['<strong>Descensores autofrenantes y rack</strong>', 'Rack: modular el frenado durante el descenso según el peso.', 'Rack de acero inoxidable y aluminio; cuerda de 9 a 13 mm; carga máxima 100 kg.'],
          ['<strong>Bloqueadores de puño</strong>', 'Ascender por cuerdas fijas; formar sistemas de tracción o ventaja mecánica.', 'Aluminio, acero inoxidable, plástico, caucho y nilón; 165 g aprox.; cuerda de 8 a 13 mm.'],
          ['<strong>Placa multianclaje</strong>', 'Distribuir y ordenar múltiples maniobras.', 'Aleación de aluminio; carga de rotura de 36, 45 y 50 kN.'],
          ['<strong>Poleas</strong>', 'Realizar polipastos (simples o dobles).', 'Cuerda de 7 a 13 mm; carga de utilización máxima 4 kN x 2 = 8 kN.'],
          ['<strong>Protector de cuerda</strong>', 'Proteger la cuerda en zonas de rozamiento: muros, bordes, esquinas, piedras.', 'Acero, aluminio, TPU, poliamida, aramida. Tipos fijos y de rodillo.'],
          ['<strong>Arnés integral y pélvico</strong>', 'Rescate, ascenso y descenso por cuerda.', 'Poliamida, poliéster, aluminio y acero; puntos de enganche ventral, laterales, esternal, dorsal y posterior.'],
          ['<strong>Triángulo de evacuación</strong>', 'Evacuar rápidamente a víctimas sin lesiones que agraven su estado (por ejemplo, daño cervical).', 'TPU, poliéster y acero; peso máximo 150 kg.'],
          ['<strong>Camillas flexibles y rígidas</strong>', 'Transportar víctimas conscientes o inconscientes con lesiones graves en rescate vertical, horizontal y espacios confinados.', 'Acero inoxidable, polietileno de alta densidad, TPU, poliamida, polietileno y aluminio.'],
          ['<strong>Trípode</strong>', 'Punto alto y anclaje; desviar líneas de trabajo.', 'Aleación de aluminio.']
        ]},
        { t: 'h', text: 'Equipos de protección para rescate con cuerdas' },
        { t: 'cards', cols: 4, items: [
          { tag: 'Cabeza', title: 'Casco', html: 'Protege de golpes y de la caída de objetos. ABS, poliamida, policarbonato, poliéster de alta tenacidad y polietileno.' },
          { tag: 'Manos', title: 'Guantes', html: 'Evitan daños por abrasión de la cuerda. Piel flor de cabra y nilón elástico.' },
          { tag: 'Ojos', title: 'Protector ocular', html: 'Lentes resistentes a impactos y penetraciones; protegen de polvo y partículas. Policarbonato oftálmico.' },
          { tag: 'Visibilidad', title: 'Iluminación frontal', html: 'Para rescate y lugares de poca iluminación; adecuada en ambiente húmedo. Batería de iones de litio.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Conservación de equipos metálicos', html: 'Retira barro y alquitrán con un cepillo pequeño. Lava con agua tibia y jabón neutro (máximo 30 °C) y enjuaga. Evita chorros de alta presión tipo “Karcher”: retiran lubricantes y dañan juntas. Lubrica solo con aceites fluidos y limpia el exceso para que no manche cintas ni cuerdas.' }
      ],
      check: {
        q: '¿Cuál es la resistencia en el eje mayor de un conector simétrico o asimétrico?',
        options: ['8 kN', '7 kN', '25 kN', '50 kN'],
        answer: 2,
        explain: 'Los conectores tienen resistencia de 25 kN en el eje mayor, 8 kN en el eje menor y 7 kN con el gatillo abierto.'
      }
    },
    {
      id: 'm5l4',
      title: 'Nudos: elementos y familias',
      short: 'Elementos y familias',
      minutes: 5,
      pages: 'pp. 135-136',
      lead: 'Los nudos son fundamentales para el rescate y la supervivencia del bombero. Cada nudo quita un porcentaje de resistencia a la cuerda; por eso debe hacerse bien, alinearse después de atarlo y ser fácil de hacer y deshacer.',
      blocks: [
        { t: 'h', text: 'Elementos de un nudo' },
        { t: 'cards', cols: 3, items: [
          { tag: 'Elemento 1', title: 'Vuelta', html: 'Se forma doblando la cuerda y manteniendo sus lados paralelos.' },
          { tag: 'Elemento 2', title: 'Gasa', html: 'Se forma cruzando los lados. También se conoce como asa o gaza.' },
          { tag: 'Elemento 3', title: 'Vuelta completa', html: 'Se forma prolongando el doblez de uno de los extremos del aro. También se conoce como anillo.' }
        ]},
        { t: 'h', text: 'Las seis familias de nudos' },
        { t: 'table', headers: ['Familia', 'Nudos', '¿Para qué sirve?'], rows: [
          ['1. Anclaje', 'Ocho doble · Ocho doble gaza', 'Fijar la cuerda a un punto de anclaje.'],
          ['2. Anclaje intermedio', 'Siete · Mariposa', 'Crear un punto de anclaje o un lazo intermedio en la cuerda.'],
          ['3. Unión', 'Pescador doble · Ocho de unión', 'Unir dos cuerdas.'],
          ['4. Bloqueante', 'Prusik', 'Bloquear la cuerda; el Prusik es bidireccional.'],
          ['5. Especial', 'Dinámico', 'Nudo especial de rescate.'],
          ['6. Utilitarios', 'As de guía · Ballestrinque', 'Sujetar, amarrar o asegurar en usos generales.']
        ]},
        { t: 'callout', variant: 'tip', title: 'Cómo estudiarlos', html: 'Primero la familia, después el nudo y al final la pérdida de resistencia. Si recuerdas la familia, es más difícil confundir un nudo de unión con uno de anclaje.' }
      ],
      check: {
        q: '¿Qué nudos pertenecen a la familia de anclaje intermedio?',
        options: ['Ocho doble y ocho doble gaza', 'Siete y mariposa', 'Pescador doble y ocho de unión', 'As de guía y ballestrinque'],
        answer: 1,
        explain: 'Los nudos de anclaje intermedio son el nudo siete y el nudo mariposa. El ocho doble y el ocho doble gaza son de anclaje; el pescador doble y el ocho de unión, de unión; el as de guía y el ballestrinque, utilitarios.'
      }
    },
    {
      id: 'm5l5',
      title: 'Nudos y resistencia: la tabla que debes dominar',
      short: 'Resistencia de nudos',
      minutes: 5,
      pages: 'pp. 137-144',
      lead: 'Cada nudo correctamente realizado reduce la resistencia de la cuerda en un porcentaje aproximado. Esta tabla es una de las más rentables para el examen y para la operación.',
      blocks: [
        { t: 'table', headers: ['Familia', 'Nudo', 'Resistencia que resta', 'Nota'], rows: [
          ['Anclaje', '<strong>Ocho doble</strong>', '37 a 40%', 'Nudo de anclaje por excelencia.'],
          ['Anclaje', '<strong>Ocho doble gaza</strong>', '30%', 'Anclaje con gaza.'],
          ['Anclaje intermedio', '<strong>Siete</strong>', '45%', 'Variante del nudo romano y del mariposa.'],
          ['Anclaje intermedio', '<strong>Mariposa</strong>', '46%', 'Lazo intermedio.'],
          ['Unión', '<strong>Pescador doble</strong>', '41%', 'Une dos cuerdas.'],
          ['Unión', '<strong>Ocho de unión</strong>', '55%', 'El que más resistencia resta de la tabla.'],
          ['Bloqueante', '<strong>Prusik</strong>', 'No indica porcentaje en la guía', 'Bidireccional: trabaja en una u otra dirección según se traccione.'],
          ['Especial', '<strong>Dinámico</strong>', '43%', 'Nudo especial.'],
          ['Utilitario', '<strong>As de guía</strong>', '43%', 'Nudo utilitario.'],
          ['Utilitario', '<strong>Ballestrinque</strong>', '52%', 'Nudo utilitario.']
        ]},
        { t: 'callout', variant: 'key', title: 'Los tres datos más preguntados', html: '<strong>Ocho doble:</strong> 37-40%. <strong>Ocho de unión:</strong> 55% (el mayor). <strong>Prusik:</strong> bloqueante y bidireccional.' },
        { t: 'callout', variant: 'warn', title: 'La resistencia no es el único criterio', html: 'Un nudo debe ser adecuado para la maniobra, fácil de hacer y deshacer, y quedar bien alineado. Un nudo con menor pérdida teórica mal ejecutado es más peligroso que uno sencillo bien hecho.' }
      ],
      check: {
        q: '¿Cuál de los siguientes nudos resta aproximadamente 55% de resistencia?',
        options: ['Ocho doble gaza', 'Pescador doble', 'Ocho de unión', 'As de guía'],
        answer: 2,
        explain: 'El ocho de unión resta aproximadamente 55%, el mayor porcentaje de la tabla. El pescador doble resta 41%, el ocho doble gaza 30% y el as de guía 43%.'
      }
    },
    {
      id: 'm5l6',
      title: 'Izamiento de herramientas y seguridad',
      short: 'Izamiento y seguridad',
      minutes: 4,
      pages: 'pp. 145-146',
      lead: 'La guía muestra procedimientos para atar e izar herramientas, una manguera con pitón sin agua y una escalera simple. Más allá del nudo, la regla es siempre la misma: asegurar, alinear, verificar y mantener la zona despejada.',
      blocks: [
        { t: 'p', html: 'En el izamiento de herramientas y equipos se utilizan nudos utilitarios y amarres específicos. La guía presenta, mediante ilustraciones, el <strong>nudo cinta</strong> para unir dos extremos de cinta de amarre, el procedimiento para atar una manguera con pitón y sin agua para izarla, y el procedimiento para izar una escalera simple.' },
        { t: 'cards', cols: 3, items: [
          { tag: 'Antes de izar', title: 'Asegura y verifica', html: 'Comprueba que el nudo esté bien realizado y alineado, que la carga esté firmemente sujeta y que la cuerda y el punto de anclaje sean adecuados.' },
          { tag: 'Durante el izamiento', title: 'Zona despejada', html: 'Nadie debe permanecer debajo o cerca de la carga suspendida. La maniobra se comunica con claridad y se realiza de forma controlada.' },
          { tag: 'Herramientas', title: 'Cuidado del equipo', html: 'Protege la cuerda del roce con bordes filosos y evita que la carga golpee la estructura o a otros equipos durante el ascenso.' }
        ]},
        { t: 'callout', variant: 'tip', title: 'Principio de oro', html: 'Un nudo que se deshace solo, una carga mal amarrada o una zona no despejada convierten una maniobra rutinaria en un accidente. La prisa se queda fuera del izamiento.' }
      ],
      check: {
        q: 'Antes de izar una herramienta o una escalera, ¿qué es imprescindible verificar?',
        options: ['Que el nudo esté bien alineado, la carga asegurada y la zona despejada', 'Que la cuerda sea de fibra natural', 'Que la carga se pueda balancear libremente', 'Que haya personas debajo para recibirla'],
        answer: 0,
        explain: 'Antes de izar se verifica el nudo, la sujeción de la carga, la cuerda y el anclaje; además, la zona debe estar despejada para evitar accidentes por caída de objetos.'
      }
    }
  ]
}]);
