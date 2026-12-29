/* Módulo 04 — Ventilación positiva y extracción de humo */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([{
  id: 'm4',
  num: '04',
  title: 'Ventilación positiva y extracción de humo',
  shortTitle: 'Ventilación',
  subtitle: 'Mover el aire correcto, en la dirección correcta, en el momento correcto',
  description: 'Distingue la ventilación con presión positiva de la extracción negativa, conoce los componentes del ventilador y aplica inspección, mantenimiento y seguridad operativa.',
  minutes: 32,
  color: '#0E9384',
  tint: '#E2F5F1',
  icon: 'fan',
  pages: 'pp. 109-117',
  quiz: { count: 8, minutes: 10, pass: 70 },
  lessons: [
    {
      id: 'm4l1',
      title: 'VPP vs. extracción: dos formas de mover el humo',
      short: 'VPP vs. extracción',
      minutes: 5,
      pages: 'p. 110',
      lead: 'La ventilación no consiste solo en “sacar humo”: consiste en controlar la trayectoria del aire. Dos principios guían la táctica: presión positiva y presión negativa.',
      blocks: [
        { t: 'h', text: 'Ventilación con presión positiva (VPP)' },
        { t: 'p', html: 'La VPP utiliza un ventilador de alta potencia colocado estratégicamente en la <strong>entrada</strong> de la estructura para inyectar aire fresco a un caudal mayor del que pueden escapar los contaminantes (humo, gases calientes). Se crea una presión ligeramente positiva que “empuja” los contaminantes hacia las aberturas de salida designadas, generalmente ventanas o puertas en el lado opuesto al ventilador.' },
        { t: 'p', html: 'El principio clave es <strong>controlar la trayectoria del flujo de aire</strong> para evacuar eficientemente los subproductos de la combustión y mejorar la visibilidad para los equipos de rescate.' },
        { t: 'h', text: 'Extracción de humo (ventilación negativa)' },
        { t: 'p', html: 'Un extractor de humo es un ventilador diseñado para crear una <strong>presión negativa</strong> dentro de la estructura. Al colocarlo en una <strong>abertura de salida</strong>, succiona el humo y los gases del interior. Se usa en situaciones específicas donde se necesita un control más directo de la salida de humo o cuando la presión positiva no es la táctica más adecuada.' },
        { t: 'compare', left: { title: 'Presión positiva (VPP)', tone: 'teal', items: ['Ventilador en la ENTRADA.', 'Inyecta aire fresco.', 'Presión interior ligeramente positiva.', 'Empuja el humo hacia las salidas.', 'Mejora visibilidad y condiciones para el rescate.'] }, right: { title: 'Extracción (negativa)', tone: 'gold', items: ['Extractor en la SALIDA.', 'Succiona humo y gases.', 'Presión interior negativa.', 'Jala el humo hacia afuera.', 'Control más directo de la salida de humo.'] } },
        { t: 'callout', variant: 'tip', title: 'Truco visual', html: 'Imagina una flecha: en la VPP el ventilador <strong>empuja</strong> desde la puerta; en la extracción <strong>jala</strong> desde la ventana. Si la flecha no tiene una salida clara, el humo solo dará vueltas.' }
      ],
      check: {
        q: 'En la ventilación con presión positiva, ¿dónde se coloca el ventilador?',
        options: ['En la salida del humo, para succionarlo', 'En la entrada de la estructura, para inyectar aire fresco', 'En el techo, para extraer gases calientes', 'Dentro de la habitación siniestrada, junto al fuego'],
        answer: 1,
        explain: 'En la VPP el ventilador se coloca en la entrada para inyectar aire fresco a un caudal mayor del que escapan los contaminantes, creando presión positiva que los empuja hacia las salidas designadas.'
      }
    },
    {
      id: 'm4l2',
      title: 'Componentes del equipo de ventilación',
      short: 'Componentes',
      minutes: 4,
      pages: 'pp. 110-111',
      lead: 'Todo ventilador es una máquina simple: un motor que gira unas aspas dentro de una carcasa protegida. Conocer cada parte te ayuda a inspeccionarlo y a detectar fallas.',
      blocks: [
        { t: 'cards', cols: 2, items: [
          { tag: '01', title: 'Carcasa del ventilador', html: 'Estructura robusta que protege el motor y el impulsor. Debe resistir golpes y condiciones ambientales adversas; incluye puntos de anclaje o asas para el transporte.' },
          { tag: '02', title: 'Impulsor (aspas)', html: 'Palas diseñadas aerodinámicamente para mover grandes volúmenes de aire con eficiencia. El diseño, número de palas y material varían según el tipo y potencia del ventilador.' },
          { tag: '03', title: 'Motor', html: 'Fuente de energía que hace girar el impulsor. Puede ser eléctrico (con cable o batería) o de combustión interna (gasolina). Su potencia determina el caudal de aire.' },
          { tag: '04', title: 'Sistema de protección / rejillas', html: 'Mallas o rejillas en entrada y salida que evitan la ingestión de objetos grandes que dañen el impulsor y protegen al personal de lesiones.' },
          { tag: '05', title: 'Controles', html: 'Interruptores de encendido/apagado y, en algunos modelos, controles de velocidad variable o ángulo de inclinación.' },
          { tag: '06', title: 'Estándares', html: 'Los equipos deben cumplir normas reconocidas y especificaciones del fabricante. La guía cita, entre otras referencias, NFPA 1983, NFPA 400, EN 1177, directivas europeas de maquinaria y estándares propios del fabricante.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Lo que nunca falta', html: 'Carcasa + impulsor + motor + rejillas + controles. Si falta una rejilla, no operes el equipo: es protección para el impulsor y para ti.' }
      ],
      check: {
        q: '¿Cuál de estos NO es un componente principal del equipo de ventilación?',
        options: ['Carcasa del ventilador', 'Impulsor (aspas)', 'Cilindro de aire comprimido de 4500 psi', 'Rejillas de protección'],
        answer: 2,
        explain: 'El cilindro de aire comprimido pertenece al SCBA. El equipo de ventilación se compone de carcasa, impulsor, motor, rejillas de protección y controles.'
      }
    },
    {
      id: 'm4l3',
      title: 'Inspección preuso y posterior al uso',
      short: 'Inspección',
      minutes: 5,
      pages: 'pp. 111-113',
      lead: 'Un ventilador que no arranca en el momento crítico es un ventilador que no fue inspeccionado. La revisión se hace antes y después de cada uso, y siempre se registra.',
      blocks: [
        { t: 'h', text: 'Inspección preuso' },
        { t: 'steps', items: [
          { title: '1. Inspección visual general', html: 'Verifica que no haya daños evidentes en carcasa, rejillas, cables (eléctricos) o mangueras de combustible (gasolina). Busca grietas, abolladuras o partes sueltas.' },
          { title: '2. Impulsor', html: 'Gira el impulsor manualmente, con el motor apagado y desconectado de la energía, para comprobar que gira libremente y no roza la carcasa. Inspecciona las palas en busca de fisuras o roturas.' },
          { title: '3. Motor eléctrico', html: 'Revisa el cable de alimentación por cortes o desgastes y el estado del enchufe. Si es a batería, verifica el nivel de carga y el estado de la batería.' },
          { title: '4. Motor a gasolina', html: 'Verifica nivel de combustible y aceite, inspecciona las líneas de combustible por fugas o daños y asegúrate de que el filtro de aire esté limpio.' },
          { title: '5. Rejillas y controles', html: 'Las rejillas deben estar firmemente sujetas y sin daños. Comprueba que el interruptor de encendido/apagado funcione y que los controles de velocidad o ángulo se muevan suavemente.' }
        ]},
        { t: 'h', text: 'Inspección después del uso' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Limpieza', title: 'Sin residuos', html: 'Limpia carcasa, impulsor y rejillas para eliminar polvo, hollín o escombros acumulados durante la operación.' },
          { tag: 'Daños', title: 'Mirada detallada', html: 'Inspecciona visualmente carcasa, impulsor y rejillas para identificar daños ocurridos durante el uso.' },
          { tag: 'Motor', title: 'Ruidos y fugas', html: 'Escucha ruidos inusuales. En gasolina, verifica fugas de combustible o aceite; en eléctrico, que el cable no esté dañado.' },
          { tag: 'Registro', title: 'Documenta', html: 'Revisa los accesorios utilizados (por ejemplo, conductos de extracción) y registra fecha, nombre del inspector, hallazgos y acciones correctivas.' }
        ]}
      ],
      check: {
        q: 'Antes de girar manualmente el impulsor, ¿qué medida de seguridad es obligatoria?',
        options: ['Encender el motor para observar el giro', 'Apagar el motor y desconectarlo de la energía', 'Retirar las rejillas de protección', 'Conectar una manguera de agua'],
        answer: 1,
        explain: 'El impulsor se gira manualmente con el motor apagado y desconectado de la energía, para evitar que arranque accidentalmente y para comprobar que gira libre y sin rozar la carcasa.'
      }
    },
    {
      id: 'm4l4',
      title: 'Mantenimiento y almacenamiento del ventilador',
      short: 'Mantenimiento y almacenamiento',
      minutes: 5,
      pages: 'pp. 113-115',
      lead: 'El mantenimiento regular prolonga la vida útil del equipo y asegura que arranque cuando se necesite. Se divide en preventivo y correctivo; el almacenamiento también forma parte del cuidado.',
      blocks: [
        { t: 'h', text: 'Mantenimiento preventivo' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Limpieza', title: 'Polvo y residuos', html: 'Mantén el ventilador limpio de polvo, suciedad y residuos.' },
          { tag: 'Lubricación', title: 'Si aplica', html: 'Algunos motores requieren lubricación periódica. Sigue las recomendaciones del fabricante.' },
          { tag: 'Correas', title: 'Tensión y estado', html: 'En modelos más antiguos puede haber correas que impulsan el ventilador. Verifica tensión y estado; ajusta o reemplaza.' },
          { tag: 'Filtros', title: 'Aire limpio', html: 'Los ventiladores a gasolina suelen tener filtros de aire que deben limpiarse o reemplazarse periódicamente.' },
          { tag: 'Pruebas', title: 'Arranque y velocidades', html: 'Enciende el ventilador periódicamente para comprobar que arranca y funciona en todas las velocidades, sin vibraciones ni ruidos anormales.' }
        ]},
        { t: 'h', text: 'Mantenimiento correctivo' },
        { t: 'p', html: 'Cualquier daño identificado en las inspecciones debe repararse de inmediato por personal capacitado: grietas en la carcasa, palas dañadas del impulsor o cables eléctricos. Se reemplazan componentes desgastados como rodamientos, escobillas del motor o bujías. Si el motor presenta ruidos extraños, sobrecalentamiento o dificultad para arrancar, debe revisarlo un técnico calificado. Algunos componentes pueden requerir calibración periódica. Todo el mantenimiento se registra.' },
        { t: 'h', text: 'Almacenamiento' },
        { t: 'facts', items: [
          { v: 'Limpio y seco', l: 'antes de guardar', s: 'sin polvo ni humedad' },
          { v: 'Interior', l: 'lugar protegido', s: 'lejos de polvo, humedad y temperaturas extremas' },
          { v: 'Seguro', l: 'sin caídas', s: 'estantes o soportes; cubrir partes delicadas' },
          { v: 'Mensual', l: 'inspección', s: 'aunque no se use' }
        ]},
        { t: 'callout', variant: 'tip', title: 'Almacenar también es mantener', html: 'Un ventilador guardado en el piso, húmedo o con el impulsor expuesto a golpes se deteriora sin usarse. La inspección mensual durante el almacenamiento detecta el deterioro a tiempo.' }
      ],
      check: {
        q: '¿Cada cuánto se recomienda inspeccionar un ventilador mientras está almacenado y no se utiliza?',
        options: ['Semanalmente', 'Mensualmente', 'Cada seis meses', 'Solo cuando se va a usar'],
        answer: 1,
        explain: 'Incluso cuando no se utilicen, los ventiladores deben inspeccionarse periódicamente, por ejemplo mensualmente, para verificar que no haya signos de deterioro o daño.'
      }
    },
    {
      id: 'm4l5',
      title: 'Accesorios y seguridad operativa',
      short: 'Accesorios y seguridad',
      minutes: 5,
      pages: 'pp. 115-117',
      lead: 'Los accesorios amplían la versatilidad del ventilador, pero la seguridad depende de cómo se usan. La ventilación debe coordinarse con la extinción y la búsqueda y rescate.',
      blocks: [
        { t: 'h', text: 'Accesorios del equipo de ventilación' },
        { t: 'table', headers: ['Accesorio', 'Función', 'Cuidado clave'], rows: [
          ['Conductos de extracción', 'Mangueras flexibles resistentes al calor que dirigen el flujo del extractor hacia el exterior.', 'Revisar cortes, agujeros, abrasiones y acoplamientos; limpiar el hollín; almacenar sin dobleces permanentes.'],
          ['Adaptadores y boquillas', 'Dirigir o enfocar el flujo de aire en la salida del ventilador o en los conductos.', 'Verificar que no estén rotos o deformados y que los mecanismos de fijación funcionen.'],
          ['Soportes y trípodes', 'Elevar o inclinar el ventilador para optimizar el ángulo de entrada de aire.', 'Patas firmes, bloqueos funcionales, sin corrosión; lubricar partes móviles si es necesario.'],
          ['Generadores eléctricos', 'Alimentar ventiladores eléctricos donde no hay red eléctrica.', 'Verificar combustible, aceite, cables y conexiones; almacenar en lugar seco y ventilado.'],
          ['Baterías y cargadores', 'Alimentar ventiladores a batería.', 'Sin hinchazón, fugas ni corrosión; cargar y guardar según el fabricante, en lugar fresco y seco.'],
          ['Lonas y cintas de marcado', 'Sellar aberturas no deseadas o señalar zonas de ventilación.', 'Mantener limpias, en buen estado y almacenadas de forma organizada.']
        ]},
        { t: 'h', text: 'Consideraciones operativas' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Capacitación', title: 'Personal entrenado', html: 'Todo el personal que utilice ventiladores VPP y extractores debe recibir capacitación sobre funcionamiento, mantenimiento, inspección y procedimientos tácticos.' },
          { tag: 'POE', title: 'Procedimientos claros', html: 'Deben existir Procedimientos Operativos Estándar claros y concisos sobre cuándo y cómo utilizar la ventilación en diferentes escenarios.' },
          { tag: 'Seguridad', title: 'EPP y distancia', html: 'Usa equipo de protección personal, asegura la estabilidad del ventilador y mantén una distancia segura de las aberturas de entrada y salida.' },
          { tag: 'Coordinación', title: 'Un solo esfuerzo', html: 'Coordina la ventilación con la extinción y la búsqueda y rescate para maximizar su efectividad y evitar consecuencias no deseadas.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Evaluación post-incendio', html: 'Después de cada incidente se debe evaluar el uso del equipo de ventilación para identificar lecciones aprendidas y posibles mejoras en los procedimientos.' }
      ],
      check: {
        q: '¿Con qué operaciones debe coordinarse cuidadosamente la ventilación?',
        options: ['Solo con la atención prehospitalaria', 'Con la extinción y la búsqueda y rescate', 'Únicamente con la recarga de cilindros', 'Con el mantenimiento del vehículo'],
        answer: 1,
        explain: 'La ventilación debe coordinarse cuidadosamente con las operaciones de extinción y búsqueda y rescate para maximizar su efectividad y evitar consecuencias no deseadas.'
      }
    }
  ]
}]);
