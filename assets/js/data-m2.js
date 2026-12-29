/* Módulo 02 — Mangueras, pitones y accesorios */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([{
  id: 'm2',
  num: '02',
  title: 'Mangueras, pitones y accesorios',
  shortTitle: 'Mangueras y pitones',
  subtitle: 'El agua es solo el inicio: dominar el material es dominar la emergencia',
  description: 'Aprende a reconocer cada manguera, interpretar sus presiones, cuidar embones, elegir pitones y usar accesorios y herramientas con criterio operativo.',
  minutes: 40,
  color: '#D98E04',
  tint: '#FEF4DC',
  icon: 'hose',
  pages: 'pp. 66-89',
  quiz: { count: 8, minutes: 10, pass: 70 },
  lessons: [
    {
      id: 'm2l1',
      title: 'La manguera contra incendios y sus tipos',
      short: 'Tipos de manguera',
      minutes: 7,
      pages: 'pp. 66-70',
      lead: 'La manguera es el tubo flexible que lleva el agua desde la fuente de abastecimiento hasta el lugar de descarga. En el Perú también se le llama “paño”. Conocer sus tipos te permite elegir la herramienta correcta para cada escenario.',
      blocks: [
        { t: 'p', html: 'Para ser confiable, una manguera de incendios debe construirse con los mejores materiales y no debe usarse para fines distintos al combate de incendios. Debe cumplir cuatro condiciones básicas:' },
        { t: 'facts', items: [
          { v: '01', l: 'Flexible', s: 'para maniobrar y acomodar' },
          { v: '02', l: 'Resistente al agua', s: 'sin filtrar ni deformarse' },
          { v: '03', l: 'Interior liso', s: 'para reducir pérdidas de presión' },
          { v: '04', l: 'Cubierta duradera', s: 'frente a abrasión y ambiente' }
        ]},
        { t: 'h', text: 'Tipos de manguera usados por el CGBVP' },
        { t: 'table', headers: ['Tipo y otros nombres', 'Presiones (trabajo / prueba / rotura)', 'Diámetros y largo', 'Uso principal'], rows: [
          ['<strong>Alta presión</strong><br><span class="muted">Devanadera, manguera de carrete</span>', '350 / 600 / 900 psi', '3/4” (19 mm) y 1” (25 mm)<br>30 m (100 pies)', 'Sistemas de alta presión, gabinetes con carrete (doméstico e industrial) y servicio de incendios montado en vehículos.'],
          ['<strong>Tejida de poliéster, chaqueta simple</strong><br><span class="muted">Manguera de gabinete, manguera de lona</span>', '150 / 300 / 500 psi', '1 ½” (38 mm) y 2 ½” (64 mm)<br>30 m (100 pies)', 'Gabinetes de mangueras contra incendios domésticos y comerciales.'],
          ['<strong>Caucho-nitrilo</strong><br><span class="muted">Manguera de nitrilo, sintética</span>', '250 / 500 / 750 psi', '1 ½” (38 mm) y 2 ½” (64 mm)<br>30 m (100 pies)', 'Servicio de incendios (bomberos) y gabinetes de mangueras industriales.'],
          ['<strong>Tejida de poliéster, doble chaqueta</strong><br><span class="muted">Doble chaqueta, abastecimiento</span>', '300 / 600 / 850 psi', '1 ¾” (44 mm) y 3” (75 mm)<br>20 m (75 pies)', '1 ¾”: ataque interior en fuegos de gran intensidad. 3”: abastecimiento (poca pérdida de presión y gran volumen de descarga).'],
          ['<strong>Succión</strong><br><span class="muted">Absorbente, manguera rígida</span>', 'Presión negativa hasta -30 psi', '2 ½” (64 mm), 3” (75 mm) y 4 ½” (113 mm)<br>3 m y 6 m', 'Abastecimiento desde hidrantes y otras fuentes donde sea necesario succionar.']
        ]},
        { t: 'p', html: 'Las mangueras de <strong>chaqueta simple</strong> tienen cubierta de poliéster y poca resistencia a hidrocarburos, solventes y ácidos. Las de <strong>caucho-nitrilo</strong> tienen cubierta de caucho-nitrilo y buena resistencia a hidrocarburos, solventes y ácidos suaves. La <strong>doble chaqueta</strong> tiene doble refuerzo textil y mediana resistencia química; sus embones son de aluminio forjado. La de <strong>alta presión</strong> tiene doble refuerzo textil y cubierta de caucho-nitrilo, con muy buena resistencia a hidrocarburos, solventes y ácidos fuertes.' },
        { t: 'callout', variant: 'tip', title: 'Cómo recordar los diámetros', html: 'Si ves <strong>1 ¾”</strong>, piensa en <strong>ataque interior</strong> (doble chaqueta). Si ves <strong>3”</strong>, piensa en <strong>abastecimiento</strong>. Si ves <strong>4 ½”</strong> o una manguera semirrígida, piensa en <strong>succión</strong>.' }
      ],
      check: {
        q: '¿Qué manguera se utiliza para ataque interior en fuegos de gran intensidad y qué diámetro tiene?',
        options: ['Chaqueta simple de 2 ½”', 'Doble chaqueta de 1 ¾”', 'Succión de 3”', 'Alta presión de 3/4”'],
        answer: 1,
        explain: 'La manguera tejida de poliéster de doble chaqueta de 1 ¾” (44 mm) se usa para ataque interior en fuegos de gran intensidad. La de 3” de la misma construcción se destina al abastecimiento.'
      }
    },
    {
      id: 'm2l2',
      title: 'Daños en la manguera: causas y prevención',
      short: 'Daños y prevención',
      minutes: 6,
      pages: 'pp. 70-73',
      lead: 'Una manguera descuidada falla cuando más se necesita. La guía agrupa los daños en cuatro causas: mecánica, térmica, orgánica y química. Aprende a reconocerlas y a prevenirlas.',
      blocks: [
        { t: 'cards', cols: 2, items: [
          { tag: 'Causa 1', title: 'Daño mecánico', html: 'Cortaduras, desgaste, embones deformados o dañados y grietas en el tejido (“sudor”). <strong>Prevención:</strong> evita terrenos rugosos, escombros, vidrios, clavos y esquinas puntiagudas; no dejes que vehículos pasen encima (usa rampas o protectores); evita el cierre abrupto de pitones; cambia la posición de los dobleces al recargar; no excedas la presión desde las bombas.' },
          { tag: 'Causa 2', title: 'Daño térmico', html: 'Quemaduras por calor excesivo, deformación por contacto directo y debilitamiento por temperaturas extremas. <strong>Prevención:</strong> protege la manguera del fuego; una vez seca, no la dejes en áreas calurosas; si no se usa durante mucho tiempo, haz circular agua; mantén seco el tejido; no la desenrolles sobre pavimento caliente.' },
          { tag: 'Causa 3', title: 'Daño orgánico (moho)', html: 'El moho aparece en la cubierta textil húmeda y provoca putrefacción y degradación. <strong>Prevención:</strong> después de un incendio, sustituye las mangueras mojadas del vehículo por otras secas; si permanecen más de 30 días en el vehículo, inspecciónalas y móntalas de nuevo; mantén seca la lona; si no se usan, haz correr agua cada 90 días.' },
          { tag: 'Causa 4', title: 'Daño químico', html: 'Los productos y vapores químicos dañan el forro interior y pueden separarlo del recubrimiento. Hidrocarburos, pinturas, ácidos o álcalis pueden debilitar la manguera hasta hacerla reventar. <strong>Prevención:</strong> cepilla y lava cualquier contacto con ácido usando bicarbonato de sodio y agua; evita estacionar vehículos cerca (aceite y ácido de batería); descontamina si hubo materiales peligrosos.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Dos plazos que debes recordar', html: '<strong>30 días</strong> en el vehículo sin retirar → inspeccionar y montar nuevamente. <strong>90 días</strong> sin uso → hacer correr agua por el interior para que la goma no se reseque ni se agriete.' },
        { t: 'callout', variant: 'warn', title: 'Golpe de ariete', html: 'Cerrar un pitón de golpe genera una onda de presión que recorre la manguera y puede dañarla o reventarla. El cierre debe ser gradual. Esta es una de las recomendaciones más preguntadas del módulo.' }
      ],
      check: {
        q: 'Una manguera de lona quedó húmeda dentro del vehículo durante más de 30 días. ¿Qué se recomienda?',
        options: ['Usarla inmediatamente sin revisar', 'Inspeccionarla y montarla nuevamente', 'Aplicarle cloro para quitar el moho', 'Desecharla porque ya no sirve'],
        answer: 1,
        explain: 'Si las mangueras no han sido removidas del vehículo durante más de 30 días, deben ser inspeccionadas y montadas nuevamente. La humedad prolongada favorece el moho en las cubiertas textiles.'
      }
    },
    {
      id: 'm2l3',
      title: 'Lavado, secado, almacenamiento y embones',
      short: 'Cuidado y embones',
      minutes: 6,
      pages: 'pp. 74-78',
      lead: 'El cuidado posterior al incendio decide la vida útil de la manguera. Además, los embones son el punto de unión de todo el sistema: si fallan, la línea se pierde.',
      blocks: [
        { t: 'h', text: 'Lavado, secado y almacenamiento' },
        { t: 'steps', items: [
          { title: 'Lavar', html: 'Retira mugre y polvo con escobilla. Si no sale, lava con agua limpia. Si hubo aceite, usa jabón o detergente y enjuaga completamente. Para asfalto u otras materias extrañas, usa escobilla.' },
          { title: 'Secar', html: 'Las mangueras de caucho nitrilo, las rígidas de succión y las flexibles con cubierta de goma pueden ir al vehículo húmedas. Las de recubrimiento textil necesitan secado exhaustivo. Sigue siempre el procedimiento local y las recomendaciones del fabricante.' },
          { title: 'Almacenar', html: 'Enrolla y guarda en estanterías ubicadas en una habitación limpia y bien ventilada o cerca del garaje. Las estanterías pueden ser de piso, fijas a la pared o móviles para transportar la manguera hasta el vehículo.' }
        ]},
        { t: 'h', text: 'Embones: materiales, tipos y roscas' },
        { t: 'p', html: 'Los embones se fabrican de bronce, aluminio o magnesio. Deben permitir conectar y desconectar rápido y con poco esfuerzo. Los <strong>embones NST</strong> (National Standard Thread) son los usados por el Cuerpo de Bomberos: el macho tiene orejas de sujeción y la hembra tiene la empaquetadura y la taza movible con dos orejas de ajuste.' },
        { t: 'table', headers: ['Medida NST', 'Hilos por pulgada'], rows: [
          ['1 ½ pulgadas', '9 hilos'],
          ['2 ½ pulgadas', '7 ½ hilos'],
          ['4 ½ pulgadas', '5 hilos']
        ]},
        { t: 'cards', cols: 2, items: [
          { tag: 'Tipo', title: 'Embón de reducción', html: 'De tres y cinco piezas, para mangueras grandes de 2 ½” que se reducen a 1 ½”. Se usa con mangueras de 3” o más.' },
          { tag: 'Tipo', title: 'Conexión rápida (bayoneta)', html: 'Tiene pinzas accionadas por soportes u orejas que sujetan un anillo del embón macho. Se desconecta al soltar las pinzas.' },
          { tag: 'Tipo', title: 'Cuarto de vuelta', html: 'Tiene orejas dobles en cada extremo. Se conecta girando un cuarto de vuelta para que las orejas ensamblen.' },
          { tag: 'Tipo', title: 'Embones con orejas', html: 'Pueden tener 2 o 3 orejas. El de 2 orejas se atora menos; el de 3 orejas facilita el agarre con llave. Los de succión tienen orejas extendidas.' }
        ]},
        { t: 'h', text: 'Mantenimiento de embones y cambio de junta' },
        { t: 'p', html: 'Si el embón está duro, sumerge la <strong>hembra</strong> (parte giratoria) en agua tibia y jabonosa y gírala en ambos sentidos. Limpia el <strong>macho</strong> (parte fija) con cepillo; si está tapado con brea o asfalto, puede necesitar cepillo de alambre. Evita dejarlos caer, arrastrarlos o que un vehículo pase encima.' },
        { t: 'steps', items: [
          { title: 'Cambio de junta, paso 1', html: 'Quita la junta vieja o dañada.' },
          { title: 'Paso 2', html: 'Sostén la nueva junta entre el dedo medio y el pulgar, con el dedo índice en el borde interior.' },
          { title: 'Paso 3', html: 'Dobla el borde exterior hacia arriba con el dedo índice y coloca la junta dentro de la articulación, empezando por la curva más grande.' }
        ]},
        { t: 'callout', variant: 'tip', title: 'Embón hembra vs. macho', html: '<strong>Hembra:</strong> parte giratoria, lleva la empaquetadura y la taza; se limpia con agua tibia jabonosa. <strong>Macho:</strong> parte fija, con orejas de sujeción; se limpia con cepillo.' }
      ],
      check: {
        q: '¿Cuántos hilos por pulgada tiene un embón NST de 2 ½ pulgadas?',
        options: ['5 hilos', '7 ½ hilos', '9 hilos', '12 hilos'],
        answer: 1,
        explain: 'Las roscas NST estandarizan las conexiones: 1 ½” tiene 9 hilos por pulgada; 2 ½”, 7 ½ hilos; y 4 ½”, 5 hilos.'
      }
    },
    {
      id: 'm2l4',
      title: 'Pitones: profesionales y no profesionales',
      short: 'Pitones',
      minutes: 6,
      pages: 'pp. 79-82',
      lead: 'El pitón es la boquilla donde el agua se convierte en chorro. No todos son iguales: los profesionales tienen válvula de cierre, mayor flujo y diseños para trabajo pesado.',
      blocks: [
        { t: 'compare', left: { title: 'Pitones no profesionales', tone: 'gold', items: ['Para sistemas fijos y gabinetes domésticos, comerciales e industriales.', 'Bajo flujo de descarga.', 'No tienen válvula de cierre.', 'Chorro sólido: línea de 1 ½” con boquilla fija de 1/4” a 50 psi.', 'Combinación: líneas de 1”, 1 ½” y 2 ½”; patrón de chorro directo a cono abierto de 120°; 16 gpm en 1”, 60 gpm en 1 ½” y 170 gpm en 2 ½”, a 100 psi.'] }, right: { title: 'Pitones profesionales', tone: 'ember', items: ['Para cuerpos de bomberos e instalaciones industriales de alto riesgo.', 'Alto flujo de descarga.', 'Tienen válvula de cierre.', 'Diseñados para trabajo pesado.', 'Chorro sólido: boquillas intercambiables, 50 psi en líneas manuales.', 'Combinación: 100 psi, subdivididos en flujo constante, flujo regulable y automáticos.'] } },
        { t: 'h', text: 'Pitones profesionales de combinación' },
        { t: 'cards', cols: 3, items: [
          { tag: 'Flujo constante', title: 'Caudal fijo', html: '23 gpm en 1”.<br>95 gpm en 1 ½” y 1 ¾”.<br>180 o 250 gpm en 2 ½”.<br>500 gpm en chorros maestros portátiles.<br>1000 gpm en chorros maestros fijos.' },
          { tag: 'Flujo regulable', title: 'Caudal seleccionable', html: '40, 60, 95 y 125 gpm en líneas de 1 ½” y 1 ¾”.<br>125, 175 y 250 gpm en líneas de 2 ½”.' },
          { tag: 'Automáticos', title: 'Flujo autorregulado', html: 'Un resorte pivotante mantiene el flujo cuando la presión varía entre 75 y 100 psi, evitando deformar el patrón. Flujos: 10-75 gpm en 1”; 60-125 gpm en 1 ½” o 1 ¾”; 75-325 gpm en 2 ½”; 300-1250 gpm en chorros maestros. Pueden aplicar espuma no aireada.' }
        ]},
        { t: 'p', html: 'Los pitones de combinación permiten un patrón de descarga variable: desde <strong>chorro directo</strong> hasta un <strong>cono abierto de 120°</strong>, pasando por lluvia y neblina. Los pitones de chorro sólido profesionales se usan en líneas manuales y chorros maestros, con boquillas intercambiables de 1/2” a 1 1/8” en líneas de 2 ½” y de 1 ¼” a 1 ¾” en chorros maestros.' },
        { t: 'callout', variant: 'tip', title: 'Tres presiones, tres familias', html: 'Chorro sólido profesional: <strong>50 psi</strong>. Combinación profesional: <strong>100 psi</strong>. Automático: trabaja entre <strong>75 y 100 psi</strong>. Los no profesionales de combinación también usan 100 psi, pero sin válvula de cierre.' }
      ],
      check: {
        q: '¿Cuál es la diferencia clave entre un pitón profesional y uno no profesional?',
        options: ['El profesional es más liviano y no tiene válvula', 'El profesional tiene alto flujo, válvula de cierre y diseño para trabajo pesado', 'El no profesional se usa solo en incendios forestales', 'No existe diferencia; solo cambia el color'],
        answer: 1,
        explain: 'Los pitones profesionales se usan en cuerpos de bomberos e instalaciones de alto riesgo; se caracterizan por su alto flujo de descarga, contar con válvula de cierre y estar diseñados para trabajo pesado.'
      }
    },
    {
      id: 'm2l5',
      title: 'Accesorios y herramientas',
      short: 'Accesorios y herramientas',
      minutes: 5,
      pages: 'pp. 82-85',
      lead: 'La diferencia es simple: por los accesorios pasa agua; por las herramientas, no. Identificar cada pieza por sus acoples y su uso te ahorra segundos valiosos en la emergencia.',
      blocks: [
        { t: 'callout', variant: 'key', title: 'Definición clave', html: 'Un <strong>accesorio</strong> para mangueras es una pieza que se usa en la manguera para transportar agua. La diferencia con las <strong>herramientas</strong> es que por los accesorios pasa agua y por las herramientas no.' },
        { t: 'h', text: 'Accesorios que conducen agua' },
        { t: 'table', headers: ['Accesorio', 'Acoples', 'Uso'], rows: [
          ['<strong>Bifurco</strong>', '1 ingreso hembra 2 ½” · 2 salidas macho 1 ½” o 2 ½”', 'Dividir una manguera de mayor a menor diámetro o dividir el caudal. Algunos tienen llaves de compuerta.'],
          ['<strong>Trifurco con llave de corte</strong>', '1 ingreso hembra 2 ½” · 3 salidas macho 2 ½”', 'Aumentar caudal o dividirlo. Se ubica cerca de un buen abastecimiento.'],
          ['<strong>Siamesa</strong>', '2 ingresos hembra 2 ½” · 1 salida hembra 2 ½” o 4 ½”', 'Abastecimiento y columna húmeda hacia elevaciones. Cuenta con válvula check.'],
          ['<strong>Doble macho</strong>', '1 ½” o 2 ½”', 'Corregir acoples entre mangueras; transformar un bifurco en siamesa y viceversa.'],
          ['<strong>Doble hembra</strong>', '1 ½” o 2 ½”', 'Corregir maniobras; transformar un bifurco en siamesa y viceversa.'],
          ['<strong>Reducción</strong>', '2 ½” a 1 ½”', 'Reducir el diámetro de una manguera o salida de descarga; convertir salidas de 2 ½” en 1 ½”.'],
          ['<strong>Llave de compuerta</strong>', '2 ½”', 'Controlar la salida de una línea, bomba o hidrante mediante una manija de cierre. Uso: abastecimiento.']
        ]},
        { t: 'h', text: 'Empaquetaduras y herramientas' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Sella', title: 'Empaquetaduras', html: 'De nitrilo o caucho especial; van dentro de la “taza” del embón hembra. Hermetizan un accesorio, unión o acople. Diámetros: 1”, ½”, 1 ¾”, 2 ½”, 3”, 4” y 4 ½”.' },
          { tag: 'Ajuste', title: 'Llave de embón', html: 'De metal o aluminio. Se usa para ajustar acoples de mangueras, pitones y accesorios.' },
          { tag: 'Apertura', title: 'Llave de hidrante', html: 'De bronce y mango de fierro. Se usa para abrir hidrantes aéreos y ajustar mangueras.' },
          { tag: 'Reemplazo', title: 'Adaptador universal', html: 'Acople de 2 ½” salida macho, material sólido. Reemplaza una salida defectuosa por otra en buenas condiciones.' },
          { tag: 'Golpe controlado', title: 'Martillo de goma', html: 'Peso: 340 gramos. Masa de resina o jebe y cuerpo de madera. Aplica golpe o fuerza en accesorios delicados.' }
        ]},
        { t: 'callout', variant: 'tip', title: 'Para no confundir', html: '<strong>Bifurco:</strong> 1 entra, 2 salen. <strong>Trifurco:</strong> 1 entra, 3 salen. <strong>Siamesa:</strong> 2 entran, 1 sale, con válvula check. <strong>Doble macho / doble hembra:</strong> corrigen acoples y convierten bifurco ↔ siamesa.' }
      ],
      check: {
        q: '¿Qué accesorio cuenta con válvula check y se usa para abastecimiento y columna húmeda?',
        options: ['Bifurco', 'Trifurco', 'Siamesa', 'Adaptador universal'],
        answer: 2,
        explain: 'La siamesa tiene dos ingresos hembra de 2 ½” y una salida hembra de 2 ½” o 4 ½”, con válvula check. Se usa para abastecimiento y para establecer una columna húmeda de agua en mangueras hacia elevaciones.'
      }
    },
    {
      id: 'm2l6',
      title: 'Acomodo de mangueras en la cama',
      short: 'Acomodo de mangueras',
      minutes: 5,
      pages: 'pp. 86-89',
      lead: 'La cama de mangueras es el compartimiento del vehículo donde se acomodan los tramos. Un buen acomodo permite tender la línea sin torceduras ni demoras. Los métodos más usados son el acordeón o serpentín y el plano.',
      blocks: [
        { t: 'p', html: 'Las camas de mangueras suelen tener <strong>tablillas abiertas en la parte inferior</strong> para que circule el aire; sin esa ventilación, la manguera se enmohece y se pudre en poco tiempo. La parte delantera de la cama es la que mira hacia el frente del vehículo; la trasera, hacia atrás.' },
        { t: 'h', text: 'Reglas básicas antes de acomodar' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Regla 1', title: 'Revisa los embones', html: 'Antes de conectar cualquier embón, revisa los empaques y el anillo acoplador giratorio.' },
          { tag: 'Regla 2', title: 'Alinea la manguera', html: 'Cuando dos tramos estén conectados, mantén los lados de la manguera en el mismo plano. La alineación de las orejas no tiene importancia.' },
          { tag: 'Regla 3', title: 'Aprieta a mano', html: 'Los embones deben quedar apretados a mano. No uses llaves ni fuerza indebida.' },
          { tag: 'Regla 4', title: 'Elimina arrugas', html: 'Si la manguera se dobla sobre la cama, retira las arrugas pasando los dedos para que el interior del doblez quede liso. Si un embón debe girar antes de salir, haz un doble doblez con el embón en medio.' }
        ]},
        { t: 'compare', left: { title: 'Acordeón o serpentín', tone: 'ember', items: ['Puede empezar en cualquier esquina y con cualquier extremo.', 'Los dobleces quedan en cada esquina de la cama.', 'Todos los dobleces tienen la misma longitud.', 'Requiere un mínimo de 3 bomberos: uno en la cama y dos en la parte trasera.', 'Ventaja: facilita el avance con las líneas de manguera.'] }, right: { title: 'Forma plana', tone: 'gold', items: ['Se dobla la manguera de un extremo a otro por sus lados planos y a lo largo de la cama.', 'Puede empezar en cualquier esquina y con cualquier extremo.', 'Tiene aproximadamente el mismo número de dobleces que el acordeón.', 'Todos los dobleces son de la misma longitud.', 'Los extremos doblados pueden escalonarse por capa para llenar parejo el centro.'] } },
        { t: 'p', html: 'En el acomodo en acordeón, el paso 1 comienza en una esquina trasera: la manguera se extiende hacia delante y se dobla, asegurando que cada doblez recorra toda la cama. En el paso 2, cada capa se acomoda como acordeón y se resuelven los embones con un doble doblez corto. En el paso 3, el último doblez de la capa se levanta gradualmente hacia atrás; puede voltearse hacia el lado opuesto para evitar torceduras.' },
        { t: 'callout', variant: 'warn', title: 'Error frecuente', html: 'Acomodar la manguera “de cualquier manera” ahorra segundos al guardar, pero los hace perder minutos en la emergencia. El acomodo es una operación que debe hacerse correctamente, aunque no sea una emergencia en sí misma.' }
      ],
      check: {
        q: '¿Cuántos bomberos se requieren como mínimo para el acomodo en forma de acordeón o serpentín?',
        options: ['Uno', 'Dos', 'Tres', 'Cuatro'],
        answer: 2,
        explain: 'Debe usarse un mínimo de tres bomberos: uno en la cama de mangueras y los otros dos por la parte trasera de la cama.'
      }
    }
  ]
}]);
