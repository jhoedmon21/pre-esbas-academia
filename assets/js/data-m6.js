/* Módulo 06 — Signos vitales y primeros auxilios */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([{
  id: 'm6',
  num: '06',
  title: 'Signos vitales y primeros auxilios',
  shortTitle: 'Primeros auxilios',
  subtitle: 'Los primeros minutos importan: observar, decidir y actuar',
  description: 'Aprende a valorar los signos vitales y a aplicar las primeras medidas en RCP solo con las manos, desmayo, convulsiones, quemaduras, sangrados y fracturas.',
  minutes: 24,
  color: '#D4447C',
  tint: '#FCE8F0',
  icon: 'heart',
  pages: 'pp. 147-152',
  quiz: { count: 8, minutes: 10, pass: 70 },
  lessons: [
    {
      id: 'm6l1',
      title: 'Signos vitales: qué son y cómo se interpretan',
      short: 'Signos vitales',
      minutes: 7,
      pages: 'pp. 147-149',
      lead: 'Las funciones vitales son indicadores fisiológicos que muestran cómo está funcionando el cuerpo en respiración, circulación y control de la temperatura. Son señales de alerta que guían cada paso de la atención prehospitalaria.',
      blocks: [
        { t: 'table', headers: ['Signo vital', 'Valor normal en adultos', 'Alteraciones y cómo se mide'], rows: [
          ['<strong>Frecuencia cardíaca (pulso)</strong>', '60 a 100 lpm', 'Taquicardia: más de 100 lpm. Bradicardia: menos de 60 lpm. Se palpa en arteria radial, carotídea o femoral; cuenta 30 segundos y multiplica por 2.'],
          ['<strong>Frecuencia respiratoria</strong>', '12 a 20 rpm', 'Taquipnea: más de 20 rpm. Bradipnea: menos de 12 rpm. Observa el movimiento torácico durante 1 minuto (o 30 s y multiplica por 2).'],
          ['<strong>Presión arterial</strong>', '120/80 mmHg aprox.', 'Hipotensión: menos de 90/60 mmHg. Hipertensión: más de 140/90 mmHg. Se mide con esfigmomanómetro y estetoscopio.'],
          ['<strong>Temperatura corporal</strong>', '36.5 °C a 37.5 °C', 'Fiebre: más de 38 °C. Hipotermia: menos de 35 °C. Se mide con termómetro digital oral, axilar o timpánico.'],
          ['<strong>Saturación de oxígeno (SpO₂)</strong>', '95% a 100%', 'Hipoxemia: menos de 90%, requiere atención urgente. Se mide con pulsioxímetro en el dedo o en el lóbulo de la oreja.']
        ]},
        { t: 'h', text: 'Cómo se toman los signos vitales' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Pulso', title: 'Radial, carotídeo o femoral', html: 'Palpa el pulso radial (muñeca), carotídeo (cuello) o femoral. Cuenta los latidos por 30 segundos y multiplica por 2. Con monitor, coloca los electrodos según el equipo.' },
          { tag: 'Respiración', title: 'Observar el tórax', html: 'Observa el movimiento del tórax. Cuenta las respiraciones por un minuto o por 30 segundos y multiplica por 2.' },
          { tag: 'Presión arterial', title: 'Ruidos de Korotkoff', html: 'Coloca el brazalete en el brazo, infla hasta 180-200 mmHg y desinfla lentamente. El <strong>primer</strong> ruido de Korotkoff es la presión sistólica; el <strong>último</strong>, la diastólica. El método digital muestra los valores automáticamente.' },
          { tag: 'Temperatura y SpO₂', title: 'Instrumentos', html: 'La temperatura se mide en axila, boca o frente según el termómetro. El oxímetro se coloca en un dedo libre de esmalte o suciedad y se espera la lectura.' }
        ]},
        { t: 'h', text: '¿Para qué sirve valorar los signos vitales?' },
        { t: 'p', html: 'Permiten iniciar intervenciones oportunas (oxigenoterapia, control de hemorragias, RCP, estabilización del trauma), decidir el tipo de traslado y monitorear la evolución del paciente. También ayudan a priorizar la atención en el triaje y a comunicar con precisión al personal que recibe al paciente. Ignorarlos o interpretarlos mal puede subestimar la gravedad, omitir tratamientos o retrasar el traslado.' },
        { t: 'callout', variant: 'key', title: 'No son solo números', html: 'Una frecuencia respiratoria de 28 rpm, una SpO₂ de 88% o una presión de 85/50 mmHg son señales de alarma. La valoración sistemática y continua salva vidas.' }
      ],
      check: {
        q: '¿Cuál es la frecuencia respiratoria normal en un adulto?',
        options: ['8 a 12 rpm', '12 a 20 rpm', '20 a 28 rpm', '28 a 36 rpm'],
        answer: 1,
        explain: 'La frecuencia respiratoria normal en adultos es de 12 a 20 respiraciones por minuto. Más de 20 rpm se denomina taquipnea y menos de 12 rpm, bradipnea.'
      }
    },
    {
      id: 'm6l2',
      title: 'RCP solo con las manos y desmayo',
      short: 'RCP y desmayo',
      minutes: 5,
      pages: 'p. 150',
      lead: 'En una emergencia repentina, saber qué hacer de inmediato marca la diferencia mientras llega la atención especializada. Empieza por lo esencial: reconocer y actuar.',
      blocks: [
        { t: 'h', text: 'Reanimación solo con las manos (Hands-Only CPR)' },
        { t: 'steps', items: [
          { title: '1. Verifica', html: 'Si la persona <strong>no respira y no responde</strong>, actúa de inmediato.' },
          { title: '2. Llama', html: 'Llama al <strong>116</strong> y activa el sistema de emergencias.' },
          { title: '3. Comprime', html: 'Comienza compresiones fuertes y rápidas en el <strong>centro del pecho</strong>, a un ritmo de <strong>100 a 120 por minuto</strong>.' },
          { title: '4. No te detengas', html: 'Continúa hasta que llegue ayuda o haya un relevo.' }
        ]},
        { t: 'facts', items: [
          { v: '116', l: 'emergencias', s: 'llama primero' },
          { v: '100-120', l: 'por minuto', s: 'ritmo de compresiones' },
          { v: 'Centro', l: 'del pecho', s: 'ubicación de las manos' },
          { v: 'Sin pausa', l: 'hasta el relevo', s: 'no te detengas' }
        ]},
        { t: 'h', text: 'Desmayo' },
        { t: 'p', html: 'Si una persona se desmaya: acuéstala boca arriba, eleva sus piernas, afloja la ropa ajustada y asegúrate de que respire. Si no despierta en <strong>1 minuto</strong>, activa el sistema de emergencias.' },
        { t: 'callout', variant: 'warn', title: 'No confundas desmayo con paro', html: 'En el desmayo la persona suele recuperar el conocimiento y respira. Si no respira y no responde, se trata de un paro cardiorrespiratorio: la prioridad es llamar al 116 e iniciar compresiones.' }
      ],
      check: {
        q: 'En la RCP solo con las manos, ¿a qué ritmo se deben realizar las compresiones?',
        options: ['60 a 80 por minuto', '80 a 100 por minuto', '100 a 120 por minuto', '140 a 160 por minuto'],
        answer: 2,
        explain: 'Las compresiones se realizan fuertes y rápidas en el centro del pecho, a un ritmo de 100 a 120 por minuto, sin detenerse hasta que llegue ayuda o haya un relevo.'
      }
    },
    {
      id: 'm6l3',
      title: 'Convulsiones y quemaduras',
      short: 'Convulsiones y quemaduras',
      minutes: 4,
      pages: 'p. 151',
      lead: 'Dos situaciones frecuentes en las que hacer “de más” puede empeorar las cosas. Proteger, esperar y enfriar son las conductas correctas.',
      blocks: [
        { t: 'h', text: 'Convulsiones' },
        { t: 'cards', cols: 2, items: [
          { tag: 'No hacer', title: 'No sujetes ni introduzcas objetos', html: 'No sujetes a la persona ni metas objetos en su boca. Sujetarla puede causar lesiones y un objeto en la boca puede obstruir la vía aérea o romper dientes.' },
          { tag: 'Sí hacer', title: 'Protege y espera', html: 'Protege la cabeza de golpes y espera a que pase la crisis. Al finalizar, coloca a la persona <strong>de lado</strong> para evitar que se ahogue con secreciones o vómito.' }
        ]},
        { t: 'h', text: 'Quemaduras' },
        { t: 'steps', items: [
          { title: '1. Enfría', html: 'Enfría la zona con agua limpia y fresca durante <strong>10 a 15 minutos</strong>.' },
          { title: '2. No apliques remedios caseros', html: 'No uses mantequilla, pasta dental ni aceites: retienen el calor y favorecen la infección.' },
          { title: '3. Cubre', html: 'Cubre la quemadura con una gasa limpia sin apretar.' }
        ]},
        { t: 'callout', variant: 'warn', title: 'Nunca en una quemadura', html: 'Mantequilla, pasta dental, aceites, hielo directo ni reventar ampollas. Agua limpia y fresca, gasa limpia y traslado a atención médica.' }
      ],
      check: {
        q: '¿Qué NO se debe aplicar sobre una quemadura?',
        options: ['Agua limpia y fresca', 'Gasa limpia sin apretar', 'Mantequilla, pasta dental o aceites', 'Ninguna de las anteriores'],
        answer: 2,
        explain: 'En una quemadura se enfría la zona con agua limpia y fresca de 10 a 15 minutos y se cubre con gasa limpia sin apretar. No se aplican mantequilla, pasta dental ni aceites.'
      }
    },
    {
      id: 'm6l4',
      title: 'Sangrados y fracturas',
      short: 'Sangrados y fracturas',
      minutes: 4,
      pages: 'p. 152',
      lead: 'Controlar una hemorragia y no empeorar una fractura son dos habilidades básicas que cualquier aspirante debe dominar.',
      blocks: [
        { t: 'h', text: 'Sangrados' },
        { t: 'steps', items: [
          { title: '1. Presión directa', html: 'Presiona directamente sobre la herida con un paño limpio o gasa.' },
          { title: '2. Mantén la presión', html: 'Sigue presionando hasta controlar la hemorragia.' },
          { title: '3. Sangrado grave', html: 'Si el sangrado es grave, aplica <strong>torniquete</strong>.' }
        ]},
        { t: 'h', text: 'Fracturas' },
        { t: 'steps', items: [
          { title: '1. No acomodes el hueso', html: 'No intentes colocar el hueso en su lugar: puedes aumentar el daño a nervios, vasos y tejidos.' },
          { title: '2. Inmoviliza', html: 'Inmoviliza la extremidad en la posición en la que se encuentra.' },
          { title: '3. Frío local y espera', html: 'Aplica frío local y espera la atención médica.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Resumen de primeros auxilios', html: '<strong>RCP:</strong> 116 y 100-120/min. <strong>Desmayo:</strong> boca arriba, piernas elevadas; si no despierta en 1 min, emergencia. <strong>Convulsión:</strong> no sujetar, proteger cabeza, luego de lado. <strong>Quemadura:</strong> agua 10-15 min, gasa limpia. <strong>Sangrado:</strong> presión directa; grave → torniquete. <strong>Fractura:</strong> no acomodar, inmovilizar.' }
      ],
      check: {
        q: 'Ante una fractura, ¿cuál es la conducta correcta?',
        options: ['Acomodar el hueso antes de trasladar', 'Inmovilizar la extremidad en la posición en la que se encuentra', 'Masajear la zona para reducir la inflamación', 'Aplicar calor local'],
        answer: 1,
        explain: 'No se debe intentar acomodar el hueso. La extremidad se inmoviliza en la posición en que se encuentra, se aplica frío local y se espera la atención médica.'
      }
    }
  ]
}]);
