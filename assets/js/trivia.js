/* ==========================================================================
   PRE-ESBAS · trivia.js — datos de las Trivias relámpago
   --------------------------------------------------------------------------
   Las preguntas de alternativa múltiple salen del banco oficial
   (assets/js/questions.js), así que no se duplican aquí. Este archivo aporta:
     · VF       : 36 afirmaciones de "Verdadero o falso" (6 por módulo),
                  cada una con su explicación y la página de la guía.
     · ranks    : rangos de la ronda según el porcentaje de acierto.
     · decks    : configuración del "Reto relámpago" (mazo mixto).
     · ajustes  : tiempo por pregunta, vidas, puntos base, bonus de velocidad
                  y tope del multiplicador de racha.
   Cada afirmación se contrastó con el contenido de la Guía R.D. N.° 006-2025
   y con el banco de preguntas de la academia.
   ========================================================================== */
(function () {
  'use strict';

  const VF = [
    /* ---------------------------------------------------------- Módulo 01 */
    { id: 'vf-m1-1', module: 'm1', topic: 'Vigiles', page: 'pp. 6-7',
      s: 'Los vigiles, organizados por el emperador Augusto César en Roma, son considerados el primer cuerpo de bomberos de la historia.',
      a: true, why: 'Roma es considerada la cuna del bomberismo mundial: Augusto César organizó a los vigiles en el siglo I a.C.' },
    { id: 'vf-m1-2', module: 'm1', topic: 'Primeras compañías', page: 'p. 11',
      s: 'La primera compañía de bomberos voluntarios legalmente constituida del Perú fue la Chalaca N.° 1.',
      a: false, why: 'Fue la Compañía de Bomberos Voluntarios de Paita. La Chalaca N.° 1 se constituyó después.' },
    { id: 'vf-m1-3', module: 'm1', topic: 'Creación del CGBVP', page: 'pp. 34-35',
      s: 'El Cuerpo General de Bomberos Voluntarios del Perú se considera fundado el 2 de diciembre de 1953.',
      a: true, why: 'El 2 de diciembre de 1953 es la fecha de fundación del CGBVP, y el 26 de diciembre del mismo año se eligió a su primer Comandante General.' },
    { id: 'vf-m1-4', module: 'm1', topic: 'Lema institucional', page: 'p. 32',
      s: 'El lema institucional «Dios, Patria, Humanidad» se adoptó en 1953, el mismo año de la fundación del CGBVP.',
      a: false, why: 'Se adoptó oficialmente en el segundo Congreso Nacional de Bomberos Voluntarios de 1957, cuatro años después de la fundación.' },
    { id: 'vf-m1-5', module: 'm1', topic: 'Héroes', page: 'pp. 18-20',
      s: 'Juan Antonio Alarco Espinosa, Primer Héroe del bomberismo nacional, pereció en el Torreón de la Merced.',
      a: true, why: 'Juan Antonio Alarco Espinosa es el Primer Héroe del bomberismo nacional y murió combatiendo el incendio del Torreón de la Merced.' },
    { id: 'vf-m1-6', module: 'm1', topic: 'Día del Bombero', page: 'pp. 30-31',
      s: 'El Día del Bombero Peruano se celebra el 5 de diciembre en homenaje a la Compañía Italiana Roma N.° 1.',
      a: false, why: 'El 5 de diciembre se celebra en homenaje a la Unión Chalaca N.° 1, por disposición del Decreto Supremo N.° 1802 de 1951.' },

    /* ---------------------------------------------------------- Módulo 02 */
    { id: 'vf-m2-1', module: 'm2', topic: 'Tipos de manguera', page: 'p. 70',
      s: 'La manguera de succión es semirrígida y trabaja a presión negativa de hasta -30 psi.',
      a: true, why: 'La manguera de succión aspira agua de una fuente y trabaja a presión negativa de hasta -30 psi.' },
    { id: 'vf-m2-2', module: 'm2', topic: 'Daño orgánico', page: 'pp. 72-73',
      s: 'El moho en las mangueras con cubierta textil es un daño de tipo mecánico.',
      a: false, why: 'Es un daño orgánico: el moho y los microorganismos degradan la fibra de la cubierta textil.' },
    { id: 'vf-m2-3', module: 'm2', topic: 'Embones', page: 'p. 75',
      s: 'Los embones se fabrican generalmente de bronce, aluminio o magnesio.',
      a: true, why: 'Los embones —las piezas de unión roscada— se fabrican generalmente de bronce, aluminio o magnesio.' },
    { id: 'vf-m2-4', module: 'm2', topic: 'Daño mecánico', page: 'p. 71',
      s: 'El golpe de ariete se evita cerrando los pitones de forma brusca y rápida.',
      a: false, why: 'Es al revés: se previene evitando el cierre abrupto de los pitones y los cambios bruscos de presión.' },
    { id: 'vf-m2-5', module: 'm2', topic: 'Tipos de manguera', page: 'p. 68',
      s: 'La manguera de alta presión (devanadera) tiene una presión de trabajo de 250 psi.',
      a: false, why: 'La manguera de alta presión o devanadera trabaja a 350 psi.' },
    { id: 'vf-m2-6', module: 'm2', topic: 'Pitones', page: 'p. 82',
      s: 'Los pitones automáticos mantienen un flujo estable cuando la presión de trabajo varía entre 75 y 100 psi.',
      a: true, why: 'Los pitones automáticos regulan el orificio para mantener un flujo estable entre 75 y 100 psi.' },

    /* ---------------------------------------------------------- Módulo 03 */
    { id: 'vf-m3-1', module: 'm3', topic: 'EOSTI', page: 'p. 94',
      s: 'La alarma EOSTI se activa cuando al cilindro le queda aproximadamente 33% de su presión.',
      a: true, why: 'El EOSTI (End of Service Time Indicator) avisa cuando queda cerca de un tercio de la presión: es la orden de evacuar.' },
    { id: 'vf-m3-2', module: 'm3', topic: 'PASS vs EOSTI', page: 'p. 97',
      s: 'El PASS sirve principalmente para avisar al portador que debe evacuar porque le queda poco aire.',
      a: false, why: 'Quien avisa al portador para evacuar es la alarma de aire bajo (EOSTI). El PASS avisa a los demás cuando el portador está inmóvil o en peligro.' },
    { id: 'vf-m3-3', module: 'm3', topic: 'Mantenimiento', page: 'p. 100',
      s: 'La prueba hidrostática de los cilindros de acero o aluminio se realiza aproximadamente cada 5 años.',
      a: true, why: 'Los cilindros de acero o aluminio deben someterse a la prueba hidrostática aproximadamente cada 5 años.' },
    { id: 'vf-m3-4', module: 'm3', topic: 'Reguladores', page: 'p. 92',
      s: 'El regulador de primera etapa reduce la presión del cilindro a una presión intermedia de 500 a 800 psi.',
      a: false, why: 'El regulador de primera etapa reduce la alta presión del cilindro a una presión intermedia de aproximadamente 100 a 150 psi.' },
    { id: 'vf-m3-5', module: 'm3', topic: 'Inspección', page: 'p. 97',
      s: 'Durante la inspección se considera aceptable un nivel mínimo de presión del 50%.',
      a: false, why: 'El nivel mínimo aceptable durante la inspección es 90% de la presión del cilindro.' },
    { id: 'vf-m3-6', module: 'm3', topic: 'Almacenamiento', page: 'p. 102',
      s: 'Los SCBA deben almacenarse a una temperatura entre 10 °C y 30 °C, con humedad relativa menor al 60% y sin luz solar directa.',
      a: true, why: 'Esa es la condición recomendada de almacenamiento: entre 10 °C y 30 °C, humedad relativa menor al 60% y sin luz solar directa.' },

    /* ---------------------------------------------------------- Módulo 04 */
    { id: 'vf-m4-1', module: 'm4', topic: 'VPP', page: 'p. 110',
      s: 'En la ventilación con presión positiva (VPP) el ventilador se coloca en la salida para succionar el humo.',
      a: false, why: 'En la VPP el ventilador se coloca en la entrada para inyectar aire fresco. Colocarlo en la salida para succionar corresponde a la extracción.' },
    { id: 'vf-m4-2', module: 'm4', topic: 'VPP', page: 'p. 110',
      s: 'La VPP crea presión positiva dentro de la estructura y empuja el humo hacia las salidas.',
      a: true, why: 'La VPP inyecta más aire del que pueden escapar los contaminantes: la presión interior sube y el humo sale por las aberturas de salida.' },
    { id: 'vf-m4-3', module: 'm4', topic: 'Almacenamiento', page: 'p. 115',
      s: 'Durante el almacenamiento se recomienda inspeccionar el ventilador mensualmente, aunque no se use.',
      a: true, why: 'Aunque el ventilador esté guardado, se recomienda inspeccionarlo cada mes.' },
    { id: 'vf-m4-4', module: 'm4', topic: 'Inspección', page: 'p. 112',
      s: 'Antes de girar manualmente el impulsor durante la inspección preuso, se debe encender el motor.',
      a: false, why: 'Antes de girar el impulsor con la mano se debe apagar el motor y desconectarlo de la energía.' },
    { id: 'vf-m4-5', module: 'm4', topic: 'Accesorios', page: 'p. 115',
      s: 'Los conductos de extracción dirigen el flujo de aire del extractor hacia el exterior.',
      a: true, why: 'Los conductos de extracción conducen el aire y los contaminantes desde el extractor hacia el exterior.' },
    { id: 'vf-m4-6', module: 'm4', topic: 'Mantenimiento', page: 'p. 114',
      s: 'El mantenimiento correctivo consiste en limpiar, lubricar y revisar correas y filtros.',
      a: false, why: 'Eso es el mantenimiento preventivo. El correctivo repara daños y reemplaza piezas desgastadas como rodamientos, escobillas o bujías.' },

    /* ---------------------------------------------------------- Módulo 05 */
    { id: 'vf-m5-1', module: 'm5', topic: 'Cuerdas de rescate', page: 'p. 121',
      s: 'La cuerda semi-estática, usada en la mayoría de incidentes de rescate, tiene una elongación de 40%.',
      a: false, why: 'La cuerda semi-estática tiene una elongación de 4%, no de 40%.' },
    { id: 'vf-m5-2', module: 'm5', topic: 'Materiales', page: 'p. 119',
      s: 'Las cuerdas de fibra natural ya no se aceptan para acciones de rescate.',
      a: true, why: 'Tras largas pruebas y evaluaciones, las cuerdas de fibra natural no ofrecen garantías para el rescate y ya no se aceptan.' },
    { id: 'vf-m5-3', module: 'm5', topic: 'Nudos bloqueantes', page: 'p. 142',
      s: 'El nudo Prusik es bloqueante y bidireccional.',
      a: true, why: 'El Prusik es un nudo bloqueante y bidireccional: agarra en ambos sentidos.' },
    { id: 'vf-m5-4', module: 'm5', topic: 'Resistencia de nudos', page: 'p. 137',
      s: 'El nudo ocho doble correctamente realizado no resta resistencia a la cuerda.',
      a: false, why: 'El ocho doble bien realizado resta aproximadamente 37 a 40% de la resistencia de la cuerda.' },
    { id: 'vf-m5-5', module: 'm5', topic: 'Inspección', page: 'p. 123',
      s: 'En una cuerda de doble trenza, una reducción del diámetro puede indicar que el núcleo se ha roto.',
      a: true, why: 'Una reducción del diámetro en la doble trenza puede ser señal de que el núcleo está roto: la cuerda debe salir de servicio.' },
    { id: 'vf-m5-6', module: 'm5', topic: 'Tipos de cuerda', page: 'p. 119',
      s: 'La cuerda utilitaria es la que se utiliza para sujetar personas.',
      a: false, why: 'La cuerda de rescate es la que sujeta personas; la utilitaria se usa para cualquier otra situación, como izar equipos.' },

    /* ---------------------------------------------------------- Módulo 06 */
    { id: 'vf-m6-1', module: 'm6', topic: 'Signos vitales', page: 'p. 147',
      s: 'La frecuencia cardíaca normal en un adulto es de 60 a 100 latidos por minuto.',
      a: true, why: 'La frecuencia cardíaca normal en un adulto va de 60 a 100 latidos por minuto.' },
    { id: 'vf-m6-2', module: 'm6', topic: 'Signos vitales', page: 'p. 147',
      s: 'La frecuencia respiratoria normal en un adulto es de 20 a 30 respiraciones por minuto.',
      a: false, why: 'La frecuencia respiratoria normal en un adulto es de 12 a 20 respiraciones por minuto.' },
    { id: 'vf-m6-3', module: 'm6', topic: 'RCP', page: 'p. 150',
      s: 'En la RCP solo con las manos, las compresiones se aplican en el centro del pecho a 100–120 por minuto.',
      a: true, why: 'La RCP solo con las manos usa compresiones fuertes y rápidas en el centro del pecho, a 100–120 por minuto, tras llamar al 116.' },
    { id: 'vf-m6-4', module: 'm6', topic: 'Convulsiones', page: 'p. 151',
      s: 'Ante una convulsión se debe sujetar a la persona e introducirle un objeto en la boca para que no se muerda la lengua.',
      a: false, why: 'Durante una convulsión no se debe sujetar a la persona ni introducir objetos en su boca; hay que proteger la cabeza de golpes.' },
    { id: 'vf-m6-5', module: 'm6', topic: 'Signos vitales', page: 'p. 147',
      s: 'Una saturación de oxígeno (SpO2) menor al 90% indica hipoxemia que requiere atención urgente.',
      a: true, why: 'Una SpO2 por debajo del 90% indica hipoxemia y exige atención urgente.' },
    { id: 'vf-m6-6', module: 'm6', topic: 'Quemaduras', page: 'p. 151',
      s: 'Ante una quemadura se debe enfriar la zona con agua limpia y fresca de 10 a 15 minutos y cubrirla con gasa limpia sin apretar.',
      a: true, why: 'El cuidado inmediato de una quemadura es enfriarla con agua limpia y fresca entre 10 y 15 minutos y cubrirla con gasa limpia sin apretar.' }
  ];

  window.TRIVIA_DATA = {
    timePerQ: 15,       // segundos por pregunta
    lives: 3,           // corazones por ronda
    basePoints: 100,    // puntos por acierto
    speedBonus: 50,     // bonus máximo por velocidad
    comboStep: 0.25,    // cuánto sube el multiplicador por acierto seguido
    comboMax: 3,        // tope del multiplicador de racha
    xpDivisor: 20,      // puntos ÷ xpDivisor = XP de la ronda
    perfectXp: 40,      // XP extra por ronda perfecta
    vf: VF,
    decks: {
      reto: {
        id: 'reto', title: 'Reto relámpago', kicker: 'Todos los módulos', count: 12,
        desc: '12 preguntas sorpresa de los seis módulos: alternativa múltiple y verdadero o falso.',
        icon: 'bolt', color: '#E5482D', tint: '#FDEDE7'
      }
    },
    ranks: [
      { min: 100, name: 'Leyenda de la trivia', icon: 'trophy' },
      { min: 85, name: 'Comandante', icon: 'award' },
      { min: 70, name: 'Instructor', icon: 'shield' },
      { min: 50, name: 'Guardia', icon: 'fire' },
      { min: 30, name: 'Cadete', icon: 'spark' },
      { min: 0, name: 'Aspirante', icon: 'bolt' }
    ]
  };
})();
