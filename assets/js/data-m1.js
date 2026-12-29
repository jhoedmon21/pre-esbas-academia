/* Módulo 01 — Historia y estructura del CGBVP */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([{
  id: 'm1',
  num: '01',
  title: 'Historia y estructura del CGBVP',
  shortTitle: 'Historia y estructura',
  subtitle: 'De los vigiles de Roma al Comando Nacional',
  description: 'Recorre el origen del bomberismo, las primeras compañías del Perú, sus héroes, símbolos y la organización que hoy sostiene al CGBVP.',
  minutes: 58,
  color: '#E4572E',
  tint: '#FDEDE7',
  icon: 'landmark',
  pages: 'pp. 6-65',
  quiz: { count: 8, minutes: 10, pass: 70 },
  lessons: [
    {
      id: 'm1l1',
      title: 'El fuego y los primeros bomberos de la historia',
      short: 'Origen del bomberismo',
      minutes: 4,
      pages: 'pp. 6-7',
      lead: 'Antes de los camiones, las mangueras y los equipos de respiración, el fuego ya había obligado a las ciudades a organizarse. Entender ese origen te ayuda a valorar por qué la disciplina y la técnica son inseparables.',
      blocks: [
        { t: 'h', text: 'El fuego que nos transformó' },
        { t: 'p', html: 'El conocimiento del fuego permitió cocinar los alimentos, calentar el agua, iluminar la noche y desarrollar la técnica. Pero cuando las ciudades crecieron, un incendio podía arrasar viviendas enteras. Entonces aparecieron las primeras respuestas colectivas: <strong>cadenas de baldes</strong>, reservorios de agua y vecinos que socorrían a los afectados.' },
        { t: 'p', html: 'Con el tiempo se necesitaron máquinas capaces de imprimir <strong>presión al agua</strong>. Primero se usaron fuelles; después, mecanismos cada vez más complejos. Así nacieron las primeras máquinas contra incendios.' },
        { t: 'h', text: 'Grecia y Roma: las primeras máquinas' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Grecia · s. IV a.C.', title: 'La SIPHONA', html: 'Inventada por <strong>Ctesibio</strong> cuatro siglos antes de Cristo. Herón, en el año <strong>200 a.C.</strong>, construyó un aparato para extinguir incendios cuyas características esenciales se usaron hasta dos mil años más tarde.' },
          { tag: 'Roma · 300 a.C.', title: 'La JERINGA', html: 'Un cilindro con un pistón que imprimía presión al agua. En un extremo se ajustaba un “reducidor”. Se usó en Roma hacia el año 300 a.C. y seguía en uso en Inglaterra a fines del siglo XII.' }
        ]},
        { t: 'h', text: 'Los vigiles: el primer Cuerpo de Bomberos' },
        { t: 'p', html: 'En el año 64 de la era común, un gran incendio abarcó calles enteras de Roma, una ciudad de unos 800,000 habitantes. Para combatir el fuego y el desorden, el emperador <strong>Augusto César</strong> creó a los <strong>vigiles</strong>: una guardia urbana con patrullaje y vigilancia constante.' },
        { t: 'facts', items: [
          { v: '600', l: 'esclavos', s: 'en la primera organización de los vigiles' },
          { v: '10,000', l: 'bomberos', s: 'tras la reorganización del año 6 d.C.' },
          { v: '10', l: 'cohortes', s: 'equivalentes a compañías de bomberos' },
          { v: '26', l: 'años', s: 'de servicio para recibir pensión de retiro' }
        ]},
        { t: 'p', html: 'La organización llegó a tener un prefecto, un subprefecto, diez tribunos, cien centuriones y un número indeterminado de bomberos. Cada cohorte contaba con dos sifonas, escaleras, escobas de metal, picotas, mallas, palas, hachas y cubos tejidos. Los romanos recordaban a este cuerpo como las <strong>Cohortes Vigilium</strong>.' },
        { t: 'callout', variant: 'key', title: 'Roma, cuna del bomberismo mundial', html: 'El primer Cuerpo de Bomberos con organización reconocida funcionó en Roma durante el primer siglo a.C. y fue organizado por Augusto César. Los vigiles recibían paga y una pensión al retirarse después de 26 años de servicio.' }
      ],
      check: {
        q: 'Después de la reorganización del año 6 d.C., ¿cuántos bomberos integraban los vigiles?',
        options: ['600 esclavos', '2,000 hombres', '10,000 bomberos', '800,000 habitantes'],
        answer: 2,
        explain: 'Augusto César reorganizó el cuerpo hacia el año 6 d.C. y lo integró con 10,000 bomberos, entre esclavos libertos y ciudadanos romanos, divididos en diez cohortes.'
      }
    },
    {
      id: 'm1l2',
      title: 'Inventos que cambiaron el combate del fuego',
      short: 'Inventos clave',
      minutes: 5,
      pages: 'pp. 7-8',
      lead: 'Cada herramienta que hoy usas tiene una historia. Estas fechas explican cómo se pasó del cubo de cuero a la bomba de vapor y a las mangueras modernas.',
      blocks: [
        { t: 'p', html: 'Entre los siglos XV y XIX, el combate de incendios dejó de depender solo del esfuerzo humano. La clave fue <strong>alejar a los bomberos del fuego</strong> y llevar el agua con más presión y caudal.' },
        { t: 'timeline', items: [
          { y: '1460', t: 'Fráncfort del Meno', d: 'La ciudad ya tenía leyes para proveer protección contra incendios.' },
          { y: '1518', t: 'Primer carro de bomberos', d: 'El alemán Anthony Blatner lo construye en Augsburgo: una bomba tirada por caballos que debía acercarse peligrosamente al fuego.' },
          { y: '1672', t: 'Primera manguera flexible', d: 'El holandés Jan Vander Heijden la inventa: cuero, tramos de 50 pies y uniones de bronce. Ya no hacía falta exponer a los bomberos junto a las llamas.' },
          { y: '1716', t: 'Primera compañía en Francia', d: 'Creada a cargo de François du Mouriez du Périer, con doce bombas.' },
          { y: '1732 y 1736', t: 'Filadelfia', d: 'Anthony Nichols construye la primera máquina contra incendios de Estados Unidos (1732). En 1736 se crea allí la primera compañía de bomberos voluntarios.' },
          { y: '1748', t: 'Bomba de mano de Newsham', d: 'El ingeniero inglés Richard Newsham perfecciona la bomba de mano con balancines para varios operadores. Su chorro alcanzaba 60 pies de altura.' },
          { y: '1811', t: 'Batallón de Bomberos', d: 'Napoleón crea en París el primer Cuerpo de Bomberos militar del mundo, bajo el Prefecto de Policía y destinado a misiones pacíficas.' },
          { y: '1829', t: 'Máquina de vapor', d: 'George Brathwalte la inventa en Londres: pesaba 12 toneladas, tenía un motor de 10 caballos de fuerza y lanzaba 250 galones de agua por minuto.' },
          { y: '1866', t: 'Regimiento de bomberos', d: 'Napoleón III transforma el batallón de París en un regimiento y extiende su jurisdicción al departamento del Sena.' }
        ]},
        { t: 'callout', variant: 'tip', title: 'Truco de memoria', html: 'Asocia la fecha con el objeto: <strong>1518 → carro</strong>; <strong>1672 → manguera</strong>; <strong>1748 → bomba de mano</strong>; <strong>1829 → vapor</strong>. Cuatro fechas, cuatro saltos tecnológicos.' }
      ],
      check: {
        q: '¿Qué aporte hizo Richard Newsham en 1748?',
        options: ['El primer carro de bomberos tirado por caballos', 'La primera manguera flexible de cuero', 'Una bomba de mano con balancines y chorro de 60 pies', 'La primera máquina de vapor contra incendios'],
        answer: 2,
        explain: 'Newsham desarrolló y perfeccionó la bomba de mano: sus balancines permitían que varios hombres la operaran, aumentando fuerza y presión. El chorro alcanzaba 60 pies.'
      }
    },
    {
      id: 'm1l3',
      title: 'El Perú antes de las compañías de bomberos',
      short: 'Virreinato y República',
      minutes: 5,
      pages: 'pp. 8-10',
      lead: 'Antes de Paita, la Chalaca o la Roma, en el Perú hubo intentos de organización que nacieron, se apagaron y dejaron aprendizajes. Conocerlos evita confundir fechas y protagonistas.',
      blocks: [
        { t: 'h', text: 'Virreinato: los primeros intentos' },
        { t: 'p', html: 'Lima era el centro del Virreinato del Perú y un foco codiciado por piratas y saqueadores. En ese contexto, el Virrey <strong>Manuel Amat y Juniet</strong> creó, mediante su “auto de buen gobierno”, la primera organización de bomberos, fundada el <strong>2 de enero de 1772</strong>. Estaba integrada por carpinteros, carroceros y albañiles que acudían al toque de las campanas de los templos con sus herramientas. Con el tiempo, la misión pasó a los <strong>aguadores</strong>, el gremio encargado de proveer agua a las casas de Lima.' },
        { t: 'p', html: 'En 1810, durante el gobierno del Virrey José Fernando de Abascal y Souza, existió en el Callao la <strong>Compañía de Bomberos Morenos Libres</strong>, capitaneada por Ignacio Molina y acantonada en el Castillo del Sol. Sofocó un incendio en la casa del contador general de la aduana, Francisco María Pizarro, en la actual Plaza Matriz del Callao.' },
        { t: 'h', text: 'República: prevenir y organizar' },
        { t: 'timeline', items: [
          { y: '3 dic. 1823', t: 'Depósitos de herramientas', d: 'Ya declarada la independencia, se dispuso crear depósitos para almacenar lampas, picos, escaleras y baldes.' },
          { y: '11 nov. 1823', t: 'Reglamento de Policía', d: 'El Mariscal Agustín Gamarra dictó un reglamento con sentido preventivo para prohibir lo que pudiera causar incendios.' },
          { y: '7 oct. 1845', t: 'Compañía de 50 hombres', d: 'El Mariscal Ramón Castilla dispuso organizar una compañía sobre la base de la Intendencia de la Policía, con 50 hombres instruidos para apagar incendios.' },
          { y: '20 set. 1846', t: 'Incendio de los Portales', d: 'El fuego en los Portales de la Plaza de Armas de Lima impresionó a Castilla, quien dispuso generalizar el servicio y comprar bombas.' },
          { y: '2 oct. 1847', t: 'Reglamento de bombas', d: 'Se encargó a la prefectura formular el reglamento para el manejo de las bombas contra incendio.' },
          { y: '1850', t: 'Llega la primera bomba a brazo', d: 'Se incorpora al Perú la primera bomba a brazo, un hito en la lucha contra incendios.' }
        ]},
        { t: 'h', text: 'Los intentos que no perduraron' },
        { t: 'cards', cols: 3, items: [
          { tag: 'Callao · 1855', title: 'Los Ferrusolas', html: 'Jóvenes entusiastas del Callao formaron esta asociación y pidieron al prefecto José María Raygada una bomba a brazos y equipamiento básico.' },
          { tag: 'Callao · 1855', title: 'Compañía Reyna', html: 'Nació como Compañía de Ganchos, Hachas y Escalas Reyna. Aprobada el 3 de noviembre de 1855, inició actividades el 18 de noviembre con Guillermo Higginson como capitán. Se disolvió en 1862.' },
          { tag: 'Lima · 1860', title: 'Compañía de Seguridad Pública', html: 'Creada el 30 de diciembre de 1860, bajo disciplina castrense y control de la Intendencia de Policía, con celadores bomberos que pernoctaban en el cuartel.' }
        ]},
        { t: 'p', html: 'El <strong>1 de diciembre de 1860</strong>, un incendio en la calle Marco Polo, en el molino a vapor de los señores Moller, Moore y Cía., devastó una gran área del Callao. La Compañía Reyna no prestó servicio ese día por una disensión política. Esa tragedia mostró la necesidad de una organización sólida y permanente.' },
        { t: 'callout', variant: 'key', title: 'No confundas fechas', html: '1772 fue la primera organización virreinal creada por Amat y Juniet. 1855 fue el intento de la Compañía Reyna. La primera compañía de bomberos voluntarios legalmente constituida sería la de <strong>Paita, en 1860</strong>.' }
      ],
      check: {
        q: '¿Qué gremio asumió más tarde la misión de proveer agua a las casas de Lima, relacionada con la lucha contra incendios?',
        options: ['Los carpinteros', 'Los aguadores', 'Los carroceros', 'Los albañiles'],
        answer: 1,
        explain: 'La misión encomendada a carpinteros, carroceros y albañiles pasó más tarde a los aguadores, el gremio encargado de proveer de agua a las nacientes casas de la ciudad de Lima.'
      }
    },
    {
      id: 'm1l4',
      title: 'Paita, la Chalaca y la Roma: las primeras compañías',
      short: 'Paita, Chalaca y Roma',
      minutes: 6,
      pages: 'pp. 10-13',
      lead: 'Tres compañías, tres historias y tres fechas que suelen aparecer en los exámenes. Aquí las separamos con claridad.',
      blocks: [
        { t: 'cards', cols: 3, items: [
          { tag: 'Paita · 28 ago. 1860', title: 'La primera legalmente constituida', html: 'En la Ciudad de San Francisco de Paita (Piura) se crea la <strong>Compañía de Bomberos Voluntarios de Paita</strong>. Alejandro Blaker, de nacionalidad inglesa, asumió el mando el 24 de noviembre de 1860. En 1864 dejó de operar por falta de recursos y apoyo; en 1940 se reorganizó y hoy es la <strong>Paita N.° 31</strong>.' },
          { tag: 'Callao · 5 dic. 1860', title: 'Chalaca N.° 1', html: 'Un grupo de ex Ferrusolas y ex Reynas se reunió en el establecimiento de Colville y Dawson. El 5 de diciembre, 54 concurrentes acordaron solicitar permisos para crear una compañía sólida. El 7 de diciembre eligieron presidente a Arthur M. Wholey y secretario a Enrique J. Prunier. El <strong>2 de enero de 1861</strong> eligieron Comandante a <strong>Guillermo Higginson</strong>. El 26 de julio de 1868 nació la <strong>Unión Chalaca N.° 1</strong>.' },
          { tag: 'Lima · 15 abr. 1866', title: 'Roma N.° 1', html: 'Ante la amenaza de la escuadra española, Emilio Longhi convocó a la colonia italiana. El 15 de abril de 1866, en el antiguo Convento de Santo Tomás, se fundó la Compañía Italiana de Bomberos Voluntarios Roma N.° 1 con <strong>290 socios</strong>. Longhi fue presidente provisional y Giuseppe Perfumo, secretario. Su comandante en el Combate del 2 de Mayo fue Francesco Cipriani.' }
        ]},
        { t: 'p', html: 'La Roma tuvo una actuación ejemplar en el Combate del 2 de Mayo de 1866. Al retornar a Lima, el gobierno de Mariano Ignacio Prado le otorgó una Cinta de Honor y el Congreso la declaró <strong>Benemérita a la Patria en Grado Heroico</strong>, con Medalla de Oro al Valor.' },
        { t: 'callout', variant: 'tip', title: 'Fechas que debes distinguir', html: '<strong>Paita:</strong> 28 de agosto de 1860 (creación). <strong>Chalaca:</strong> 5 de diciembre de 1860 (reunión fundacional) y 2 de enero de 1861 (primer comandante activo). <strong>Roma:</strong> 15 de abril de 1866 (fundación).' }
      ],
      check: {
        q: '¿Qué número recibió la Compañía de Bomberos Voluntarios de Paita al reorganizarse en 1940?',
        options: ['N.° 1', 'N.° 30', 'N.° 31', 'N.° 34'],
        answer: 2,
        explain: 'Se le asignó el N.° 31 por haberse reorganizado inmediatamente después de la última compañía fundada en 1939, la Compañía de Bomberos Huancayo N.° 30.'
      }
    },
    {
      id: 'm1l5',
      title: 'France, Municipal Lima y el Combate del 2 de Mayo',
      short: 'France, Lima y el 2 de Mayo',
      minutes: 5,
      pages: 'pp. 14-17',
      lead: 'La defensa del Callao en 1866 unió a bomberos peruanos y extranjeros. De esa jornada nacieron símbolos, condecoraciones y el primer héroe nacional del bomberismo.',
      blocks: [
        { t: 'h', text: 'France N.° 2' },
        { t: 'p', html: 'La colonia francesa, representada por Theodore Wattecamps, ofreció organizar una compañía el 3 de abril de 1866 e inscribió a 114 voluntarios. El <strong>20 de abril de 1866</strong>, en el Salón Dorado del Gran Hotel Maury, se fundó la Compañía de Bomberos Voluntarios France, presidida por Edmond de Lesseps, con <strong>Jean Tribaud</strong> como primer comandante. Adoptó el N.° 2 por ser la segunda compañía fundada en Lima. Su primer cuartel estuvo en la calle Higueras (actual jirón Cusco).' },
        { t: 'h', text: 'Municipal Lima: la primera netamente peruana' },
        { t: 'p', html: 'El <strong>21 de abril de 1866</strong>, la juventud de Lima fundó la <strong>Compañía Municipal Lima</strong>, primera organización netamente peruana. Su primer comandante fue <strong>Francisco Lazo</strong>. Llegó al Callao con 209 bomberos y perdió a su joven socio Juan Antonio Alarco Espinosa en el Torreón de la Merced. Tras un receso, el 8 de setiembre de 1868 se reorganizó como Compañía Nacional de Bomberos Voluntarios Lima, con José Francisco Andraca como comandante.' },
        { t: 'compare', left: { title: 'France N.° 2', tone: 'gold', items: ['Fundada el 20 de abril de 1866 en el Gran Hotel Maury.', 'Primer comandante: Jean Tribaud.', 'Primer cuartel: calle Higueras (jirón Cusco).', 'Recibió la Medalla del Dos de Mayo el 28 de julio de 1866.'] }, right: { title: 'Municipal Lima', tone: 'ember', items: ['Fundada el 21 de abril de 1866.', 'Primera organización netamente peruana.', 'Primer comandante: Francisco Lazo.', 'Perdió a Antonio Alarco, Primer Héroe del bomberismo nacional.'] } },
        { t: 'h', text: 'El Combate del 2 de Mayo de 1866' },
        { t: 'p', html: 'La escuadra española bombardeó el Callao. Los bomberos de las compañías de Lima y el Callao combatieron incendios, evacuaron heridos y apoyaron en las líneas de defensa. Su disciplina, coraje y gallardía hicieron que el Estado reconociera como <strong>Heroicas</strong> a las compañías que participaron en el Combate del Dos de Mayo y en la guerra con Chile.' },
        { t: 'callout', variant: 'case', title: 'Escena para recordar', html: 'En el Torreón de la Merced cayó herido un sirviente de artillería. El teniente coronel Justiniano Zubiría se adelantó, pero un joven de casaca roja lo detuvo: <em>“¡Yo soy peruano; a mí me toca!”</em>. Era Antonio Alarco, de 25 años. Un cañonazo del buque Almanza lo mató junto a 27 hombres, entre ellos el coronel José Gálvez Egusquiza.' }
      ],
      check: {
        q: '¿Qué compañía adoptó el N.° 2 por ser la segunda fundada en la ciudad de Lima?',
        options: ['Roma N.° 1', 'France N.° 2', 'Municipal Lima', 'Unión Chalaca N.° 1'],
        answer: 1,
        explain: 'La Compañía de Bomberos Voluntarios France adoptó el N.° 2 por ser la segunda compañía fundada en Lima, después de la Roma N.° 1.'
      }
    },
    {
      id: 'm1l6',
      title: 'Héroes: del Torreón de la Merced a El Agustino',
      short: 'Héroes del CGBVP',
      minutes: 7,
      pages: 'pp. 18-30',
      lead: 'La historia del CGBVP se sostiene en nombres propios. No los memorices como una lista suelta: asocia cada héroe con su hecho, su compañía y su fecha.',
      blocks: [
        { t: 'cards', cols: 2, items: [
          { tag: '1866 · Municipal Lima', title: 'Juan Antonio Alarco Espinosa', html: 'Nació en Lima el 13 de junio de 1841. Murió el 2 de mayo de 1866 en el Torreón de la Merced, durante el Combate del Callao. Es el <strong>Primer Héroe</strong> del bomberismo nacional. Sus restos descansan en un mausoleo del cementerio Presbítero Maestro.' },
          { tag: '1868 · Roma', title: 'Giuseppe Perfumo', html: 'Comandante que dirigió una columna de auxiliares durante la epidemia de fiebre amarilla. Se contagió al trasladar pacientes y murió el 20 de mayo de 1868. Es el <strong>primer bombero caído</strong>.' },
          { tag: '1870 · Roma', title: 'Giovanni Battista Berninzón', html: 'Veterano del Combate del 2 de Mayo. Murió el 10 de diciembre de 1870 al derrumbarse un altillo de madera mientras combatía el incendio del Monasterio de la Iglesia de la Merced.' },
          { tag: '1880 · Arica', title: 'Capitán Adolfo King Loane', html: 'Nació en 1841, participó en el Combate de Abtao (1865) y formó el batallón “Guardia Chalaca”. Como capitán de la IV División, murió el 7 de junio de 1880 defendiendo el Morro de Arica.' },
          { tag: '1881 · Garibaldi', title: 'Los Trece Garibaldinos', html: 'Fueron tomados prisioneros y fusilados en Chorrillos el 13 de enero de 1881 por cumplir su deber de extinguir incendios. Sus restos fueron recuperados el 14 de enero de 1887 y trasladados a San Pedro de Chorrillos el 1 de noviembre de 1929.' },
          { tag: '1913 · Mollendo', title: 'Samuel Málaga', html: 'Bombero de la Compañía de Bomberos de Mollendo (Arequipa). Falleció el 12 de abril de 1913 por las heridas sufridas en el incendio del 8 de abril de ese año.' },
          { tag: '1931 · Plumereros', title: 'Los cinco Mártires de Plumereros', html: 'El 14 de febrero de 1931, dos derrumbes durante el incendio de una casona de la calle Plumereros (cuadra 3 del jirón Camaná) sepultaron a cinco bomberos de las compañías Cosmopolita, Salvadora Lima y France.' },
          { tag: '1948 · Callao', title: 'Julio Upiachihua Cárdenas', html: 'Bombero de La Punta N.° 34. El 3 de octubre de 1948, junto a Lorenzo Giraldo (Salvadora Callao N.° 9), murió por disparos mientras rescataba a ciudadanos heridos en las calles del Callao.' },
          { tag: '1970 · Victoria N.° 8', title: 'Carlos Francisco León Delgado', html: 'Sargento CBP de la Compañía Victoria N.° 8. Falleció el 29 de junio de 1970 en Collique cuando su paracaídas no se abrió durante la presentación de la I Promoción de Bomberos Paracaidistas.' },
          { tag: '1974 · Roma N.° 2', title: 'Manuel Suárez Pinzas', html: 'Teniente de la Compañía Roma N.° 2. Falleció el 15 de enero de 1974 intoxicado por humo y gases tóxicos mientras combatía un incendio en un local de venta de discos de vinilo.' },
          { tag: '2000 · Salvadora Lima N.° 10', title: 'Andrés Hugo Román Gutiérrez', html: 'Capitán CBP. Murió el 26 de agosto de 2000 al colisionar y volcar la unidad de rescate que conducía hacia una emergencia en Comas, tras esquivar a un conductor negligente.' },
          { tag: '2016 · Roma N.° 2', title: 'Caídos en El Agustino', html: 'El 19 de octubre de 2016 fallecieron el Teniente Alonso Salas Chanduví y los Subtenientes Eduardo Porfirio Jiménez Soriano y Raúl Sánchez Torres, víctimas de una deflagración en un almacén de la cuadra 18 de la avenida Independencia.' }
        ]},
        { t: 'callout', variant: 'key', title: 'Cifras que honran la memoria', html: '<strong>1.º</strong> héroe: Alarco. <strong>1.er</strong> caído: Perfumo. <strong>13</strong> Garibaldinos. <strong>5</strong> Mártires de Plumereros. <strong>3</strong> caídos en El Agustino.' }
      ],
      check: {
        q: '¿Cuántos bomberos fallecieron en el incendio de El Agustino del 19 de octubre de 2016?',
        options: ['Uno', 'Dos', 'Tres', 'Cinco'],
        answer: 2,
        explain: 'Fallecieron tres bomberos de la Compañía Roma N.° 2: el Teniente Alonso Salas Chanduví y los Subtenientes Eduardo Porfirio Jiménez Soriano y Raúl Sánchez Torres, víctimas de una deflagración.'
      }
    },
    {
      id: 'm1l7',
      title: 'Símbolos, lema y mujeres en el CGBVP',
      short: 'Símbolos y mujeres',
      minutes: 4,
      pages: 'pp. 30-32, 35-37',
      lead: 'Las fechas institucionales y el lema no son adornos: expresan la identidad que se espera de cada bombero. Aquí repasamos su evolución y el ingreso de la mujer al CGBVP.',
      blocks: [
        { t: 'h', text: 'El Día del Bombero' },
        { t: 'timeline', items: [
          { y: '1910-1911', t: 'La Fiesta del Bombero', d: 'Por iniciativa de Mateo Olcese, comandante activo de la Roma, el Directorio de Bomberos de Lima acordó en 1911 celebrarla el segundo domingo de mayo, en adhesión al Día de la Madre.' },
          { y: '1921', t: 'Primera Asamblea de Lima', d: 'Ratificó el acuerdo y cambió la denominación de “fiesta” por “Día del Bombero”, manteniendo el segundo domingo de mayo.' },
          { y: '1949', t: 'Tercer domingo de mayo', d: 'El Directorio trasladó la celebración al tercer domingo de mayo para no interferir con el Día de la Madre.' },
          { y: '1951', t: 'Decreto Supremo N.° 1802', d: 'Durante el gobierno de Manuel A. Odría se declara el <strong>5 de diciembre</strong> como Día del Bombero, aniversario de la Unión Chalaca N.° 1.' },
          { y: '1973', t: 'Decreto Ley N.° 20235', d: 'Aprueba la nueva Ley Orgánica del CGBVP y mantiene el 5 de diciembre.' },
          { y: '1982', t: 'Ley N.° 23449', d: 'Ratifica el 5 de diciembre y añade la palabra “peruano”: Día del Bombero Peruano.' },
          { y: '1985', t: 'Decreto Legislativo N.° 324', d: 'Instituye el 5 de diciembre como Día del Bombero Voluntario del Perú.' },
          { y: '1999', t: 'Ley N.° 27067', d: 'En su Tercera Disposición Complementaria confirma el 5 de diciembre como Día Institucional.' }
        ]},
        { t: 'h', text: 'El lema “Dios, Patria, Humanidad”' },
        { t: 'p', html: 'Desde la fundación de la primera compañía se adoptó el lema <strong>“Dios y la Patria”</strong>. Después se usó <strong>“Humanidad y Patria”</strong> hasta 1957. En el segundo Congreso Nacional de Bomberos Voluntarios del Perú, realizado en Lima del 9 al 13 de octubre de 1957, se reglamentó el lema actual: <strong>Dios, Patria, Humanidad</strong>.' },
        { t: 'h', text: 'Las mujeres en el CGBVP' },
        { t: 'p', html: 'La presencia femenina nació en el Callao. La Benemérita Compañía Italia N.° 5 creó la primera brigada femenina de bomberas y auxiliaristas, iniciativa de su comandante <strong>Virgilio Panettiere</strong>, quien años después fue Comandante General del CGBVP (1970-1972). Esas voluntarias destacaron en el apoyo a los damnificados del terremoto de Huaraz, el 31 de mayo de 1970. En el aspecto técnico operativo, la preparación de una bombera es exactamente igual a la de un bombero.' },
        { t: 'callout', variant: 'case', title: 'Una pionera de la atención prehospitalaria', html: 'La Capitán CBP <strong>Judith Mercedes Barreto Navarro</strong>, enfermera profesional y bombera voluntaria de la Compañía Victoria N.° 8 de La Victoria, fue la primera mujer que ingresó al bomberismo para el servicio de atención prehospitalaria y formó nuevas generaciones de bomberos paramédicos.' }
      ],
      check: {
        q: '¿Quién creó la primera brigada femenina de bomberas y auxiliaristas en la Compañía Italia N.° 5 del Callao?',
        options: ['Judith Barreto Navarro', 'Virgilio Panettiere', 'Mateo Olcese', 'Delfín Puccio Ulloa'],
        answer: 1,
        explain: 'El comandante CBP Virgilio Panettiere, entonces comandante activo de la Bomba Italia y luego Comandante General del CGBVP (1970-1972), creó la primera Brigada Voluntaria Femenina.'
      }
    },
    {
      id: 'm1l8',
      title: 'La creación del CGBVP: de la idea a la unidad nacional',
      short: 'Creación del CGBVP',
      minutes: 5,
      pages: 'pp. 32-35',
      lead: 'Unificar a los bomberos del Perú tomó décadas. Esta es la secuencia de asambleas, juntas y directorios que debes dominar sin confundir a sus protagonistas.',
      blocks: [
        { t: 'timeline', items: [
          { y: 'Jun. 1940', t: 'La primera voz: Delfín Puccio Ulloa', d: 'Teniente secretario de la Compañía Olaya N.° 2 de Chorrillos, propuso la unificación nacional del bomberismo durante el 50.° aniversario de su compañía.' },
          { y: '1947', t: 'Salvadora Chiclayo retoma la idea', d: 'Entusiastas bomberos de la Compañía Salvadora Chiclayo reactivan el proyecto de unificación.' },
          { y: '3 ago. 1950', t: 'Primera Asamblea Nor Peruana', d: 'En Chiclayo, promovida por el comandante Glicerio García Campos, se forma el CGBVP Nor Peruano y se nombra a García Campos como su primer Comandante General.' },
          { y: '23-25 ene. 1953', t: 'Segunda Asamblea, en Huacho', d: 'Con representantes de todo el país, se acuerda convertir la asamblea regional en nacional y se plantea la creación de un Comando Único.' },
          { y: '19 nov. - 2 dic. 1953', t: 'Juntas Preparatorias', d: 'José Miguel Corzo Moreno preside cuatro sesiones en el cuartel de la Compañía Roma N.° 1. Se suman delegados de Lima, Callao, Cusco, Mollendo, Arequipa, Ica, Pasco, Camaná y Huancayo.' },
          { y: '2 dic. 1953', t: 'Directorio Ejecutivo Provisional', d: 'Comandante General José Miguel Corzo Moreno; Secretario General Rómulo Loyola Garay; Tesorero General Juan Baselli Castro. Esta fecha se considera la fundación del CGBVP.' },
          { y: '26 dic. 1953', t: 'Directorio Definitivo', d: 'Se elige Comandante General a Oreste Del Sante Molfino, Secretario General a Juan Bravo Rueda y Tesorero General a Juan Baselli Castro.' },
          { y: '30 ene. 1954', t: 'Instalación y juramentación', d: 'En el salón de actos de la Municipalidad de Lima se instala el Directorio Ejecutivo Titular. El CGBVP contaba entonces con 38 compañías.' }
        ]},
        { t: 'compare', left: { title: 'Directorio Provisional (2 dic. 1953)', tone: 'gold', items: ['Comandante General: José Miguel Corzo Moreno.', 'Secretario General: Rómulo Loyola Garay.', 'Tesorero General: Juan Baselli Castro.', 'Se considera la fecha de fundación del CGBVP.'] }, right: { title: 'Directorio Definitivo (26 dic. 1953)', tone: 'ember', items: ['Comandante General: Oreste Del Sante Molfino.', 'Secretario General: Juan Bravo Rueda.', 'Tesorero General: Juan Baselli Castro.', 'Se instala y juramenta el 30 de enero de 1954.'] } },
        { t: 'callout', variant: 'warn', title: 'No confundas a los comandantes', html: '<strong>Glicerio García Campos</strong> fue el primer Comandante General del CGBVP <em>Nor Peruano</em> (1950). <strong>Oreste Del Sante Molfino</strong> fue el primer Comandante General del CGBVP unificado (1953). <strong>José Miguel Corzo Moreno</strong> presidió las Juntas Preparatorias y el Directorio Provisional.' }
      ],
      check: {
        q: '¿Qué acuerdo clave se tomó en la Segunda Asamblea de Bomberos realizada en Huacho en 1953?',
        options: ['Crear la Compañía de Bomberos de Paita', 'Convertir la asamblea regional en nacional y impulsar un Comando Único', 'Declarar el 5 de diciembre como Día del Bombero', 'Fundar la Compañía Italiana Roma N.° 1'],
        answer: 1,
        explain: 'En Huacho se acordó convertir la asamblea de regional en nacional para tratar temas de todas las compañías del país, y se propuso la creación de un Comando Nacional único.'
      }
    },
    {
      id: 'm1l9',
      title: 'Naturaleza, base legal y estructura del CGBVP',
      short: 'Organización y estructura',
      minutes: 6,
      pages: 'pp. 38-48',
      lead: 'El CGBVP no es una empresa ni una entidad pública cualquiera: es una organización cívica nacional de bomberos voluntarios que prestan servicio público ad honorem. Esta lección te da el mapa institucional.',
      blocks: [
        { t: 'h', text: 'Base legal y naturaleza' },
        { t: 'cards', cols: 2, items: [
          { tag: 'DL N.° 1260 (08/12/2016)', title: 'Ley marco', html: 'Fortalece el CGBVP como parte del Sistema Nacional de Seguridad Ciudadana y regula la Intendencia Nacional de Bomberos del Perú.' },
          { tag: 'DS N.° 019-2017-IN', title: 'Reglamento del DL 1260', html: 'Aprueba el reglamento de la ley marco (17/06/2017).' },
          { tag: 'DS N.° 025-2017-IN', title: 'ROF de la INBP', html: 'Reglamento de Organización y Funciones de la Intendencia Nacional de Bomberos del Perú (17/09/2017).' },
          { tag: 'RIF del CGBVP', title: 'Resolución Ministerial N.° 897-2017-IN', html: 'Reglamento Interno de Funcionamiento, aprobado parcialmente el 20/09/2017 y modificado por acuerdo del Consejo de Oficiales Generales del 11/03/2018.' }
        ]},
        { t: 'p', html: 'El CGBVP es una <strong>organización cívica nacional</strong> conformada por bomberos voluntarios que prestan servicio público de manera <strong>voluntaria y ad honorem</strong>. Sus miembros no son considerados funcionarios ni servidores públicos; las comandancias, jefaturas y cargos también se desempeñan ad honorem. Las actividades institucionales no tienen carácter laboral y no pueden ser remuneradas.' },
        { t: 'h', text: 'Objetivos y funciones' },
        { t: 'cards', cols: 3, items: [
          { tag: 'Objetivo a', title: 'Prevenir', html: 'Promover, realizar y coordinar acciones de prevención de incendios y accidentes que pongan en peligro la vida, el medio ambiente o la propiedad.' },
          { tag: 'Objetivo b', title: 'Combatir y rescatar', html: 'Combatir, controlar y extinguir incendios; rescatar y salvar personas expuestas a peligro; atender emergencias y prestar asistencia oportuna.' },
          { tag: 'Objetivo c', title: 'Primera respuesta', html: 'Participar en el salvamento de personas en desastres naturales o antropogénicos, conforme al SINAGERD y al SINASEC.' }
        ]},
        { t: 'p', html: 'Entre sus funciones están combatir incendios, atender incidentes con materiales peligrosos, brindar atención prehospitalaria según la normativa del Sector Salud, participar en desastres, realizar estudios sobre causas y desarrollo de incendios y usar correctamente los bienes y recursos asignados.' },
        { t: 'h', text: 'Órganos de gobierno y estructura' },
        { t: 'cards', cols: 2, items: [
          { tag: 'Órgano supremo', title: 'Consejo de Oficiales Generales', html: 'Se constituye por la reunión de los Oficiales Generales activos en uso de sus derechos.' },
          { tag: 'Gestión', title: 'Comando Nacional', html: 'Órgano de gestión presidido por el Comandante General, con sede en la capital de la República. Sus resoluciones y directivas son de estricto cumplimiento.' },
          { tag: 'Comandante General', title: 'Brigadier General', html: 'Elegido por votación personal y secreta de los oficiales generales activos y de los delegados de cada Compañía. Dirige la ejecución del servicio público de bomberos.' },
          { tag: 'Vice Comandante General', title: 'Brigadier General', html: 'Dirige, supervisa y coordina el servicio operativo a través de las Comandancias Territoriales y Departamentales. Reemplaza al Comandante General en caso de vacancia, muerte, licencia o ausencia temporal.' },
          { tag: 'Órgano autónomo', title: 'Consejo Nacional de Disciplina', html: 'Administra justicia en el CGBVP con garantías constitucionales. Su presidente es un Oficial General con grado de Brigadier General y período de dos años.' },
          { tag: 'Órgano autónomo', title: 'Inspectoría General', html: 'Programa y ejecuta el control interno sobre el uso de recursos y la aplicación de normas. Su titular es un Oficial General con grado de Brigadier General y período de dos años.' }
        ]},
        { t: 'h', text: 'Organización territorial' },
        { t: 'table', headers: ['Nivel', 'Qué es', 'Dato clave'], rows: [
          ['Comandante Territorial', 'Jefe operativo que depende de la Vice Comandancia General.', 'Dirige emergencias de grandes proporciones o desastres que involucren más de una Comandancia Departamental. Requiere grado de Brigadier Mayor y al menos 4 años de antigüedad.'],
          ['Comandancia Departamental', 'Órgano operativo con jurisdicción en un departamento.', 'Agrupa como máximo 20 UBO y no más de 6 brigadas. Se crea si existen al menos 2 UBO.'],
          ['Brigada', 'Grupo funcional operativo dentro de una jurisdicción departamental.', 'Integrada por no menos de 3 y no más de 6 UBO.'],
          ['Unidad Básica Operativa (UBO)', 'Compañía de Bomberos o Estación de Bomberos.', 'Reúne las condiciones mínimas de la NDR. Todas tienen las mismas obligaciones operativas y funcionales del RIF.']
        ]},
        { t: 'callout', variant: 'tip', title: 'Regla de números', html: '<strong>2</strong> UBO mínimo para crear una Comandancia Departamental. <strong>3 a 6</strong> UBO por brigada. <strong>6</strong> brigadas como máximo por Comandancia. <strong>20</strong> UBO como máximo por Comandancia Departamental.' }
      ],
      check: {
        q: '¿Cuántas Unidades Básicas Operativas como mínimo deben existir para crear una Comandancia Departamental?',
        options: ['Una', 'Dos', 'Tres', 'Seis'],
        answer: 1,
        explain: 'Las Comandancias Departamentales se crean en función del ámbito geográfico del departamento, siempre y cuando existan creadas al menos dos (2) Unidades Básicas Operativas.'
      }
    },
    {
      id: 'm1l10',
      title: 'Grados, aspirantes, disciplina e INBP',
      short: 'Grados, disciplina e INBP',
      minutes: 7,
      pages: 'pp. 49-65',
      lead: 'Esta lección reúne lo que todo aspirante debe saber sobre su propio camino dentro de la institución: jefaturas, clases de bomberos, grados, faltas y el rol de la INBP.',
      blocks: [
        { t: 'h', text: 'Jefatura de la UBO según antigüedad' },
        { t: 'table', headers: ['Tipo de UBO', 'Comandante', 'Segundo Jefe'], rows: [
          ['Compañía centenaria', 'Brigadier', 'Teniente Brigadier'],
          ['Compañía con más de 50 años', 'Brigadier', 'Capitán'],
          ['Compañía con menos de 50 años', 'Teniente Brigadier', 'Capitán'],
          ['Estación de Bomberos', 'Teniente', 'Subteniente']
        ]},
        { t: 'p', html: 'La UBO está dirigida por el <strong>Comandante de la UBO</strong> o Primer Jefe, su personero legal y representante responsable, nombrado por el Comandante Departamental. Las compañías se organizan en Jefatura, Secciones de Línea (Máquinas, Servicios Generales, Instrucción y Entrenamiento, Atención Prehospitalaria) y Secciones de Asesoramiento (Administración e Imagen de Compañía).' },
        { t: 'h', text: 'Clases de bomberos y aspirante' },
        { t: 'cards', cols: 3, items: [
          { tag: 'Activos', title: 'Mayores de 15 años', html: 'Se incorporan libre y voluntariamente. Se clasifican en <strong>aspirantes</strong> (mayores y menores de edad) y <strong>bomberos</strong>. El ingreso se formaliza por resolución del Comando Nacional con el grado de Seccionario; al menor de edad se le reserva la incorporación hasta la mayoría de edad.' },
          { tag: 'Asimilados', title: '25 a 45 años', html: 'Personas que, desempeñando su profesión, prestan apoyo a los fines institucionales. Inician con el grado de Teniente; con maestría pueden incorporarse como Capitán. Su ascenso está restringido hasta el grado de Brigadier.' },
          { tag: 'En retiro', title: '70 años o incapacidad', html: 'Pasa a retiro por cumplir 70 años, por incapacidad física o mental permanente, o a su solicitud. Puede asumir cargos de instrucción o comisiones y usar el uniforme en ceremonias oficiales.' }
        ]},
        { t: 'p', html: 'El <strong>aspirante</strong> es la persona natural mayor de 15 años y menor de 31 que se presenta voluntariamente a la Compañía o Estación. Tras recepción, selección e inducción, es propuesto por el Comandante a la Comandancia Departamental, que lo certifica. Al incorporarse a la Escuela Básica tiene derecho a recibir gratuitamente cursos, entrenamientos y asesoría. Debe cumplir las metas académicas y las normas disciplinarias; su incumplimiento puede causar separación.' },
        { t: 'h', text: 'Grados jerárquicos' },
        { t: 'table', headers: ['Categoría', 'Grados'], rows: [
          ['Oficiales Generales', 'Brigadier General · Brigadier Mayor'],
          ['Oficiales Superiores', 'Brigadier · Teniente Brigadier'],
          ['Oficiales', 'Capitán · Teniente · Subteniente'],
          ['Personal Subalterno', 'Seccionario · Aspirante']
        ]},
        { t: 'callout', variant: 'warn', title: '“Comandante” es un cargo, no un grado', html: 'El cargo de Comandante se activa cuando se implementa un Sistema de Comando de Incidentes (SCI). Dirigirse a un efectivo por su grado, posterior a su encargatura, no es una falta de respeto: es respeto a la normativa del CGBVP.' },
        { t: 'h', text: 'Régimen disciplinario' },
        { t: 'table', headers: ['Gravedad', 'Sanciones'], rows: [
          ['Leves', 'Amonestación · Suspensión de hasta 15 días'],
          ['Graves', 'Suspensión no menor de 16 días ni mayor de 2 años'],
          ['Muy graves', 'Suspensión de 2 a 3 años con degradación · Expulsión · Expulsión deshonrosa']
        ]},
        { t: 'p', html: 'El régimen disciplinario se aplica a todo el personal en actividad o retiro. El subordinado obedece las órdenes siempre que no sean contrarias a la Constitución y demás normas vigentes; si existe riesgo eminente para la vida y la salud, puede manifestar y explicar las razones por las cuales no cumplirá la orden. Las infracciones se clasifican en leves, graves y muy graves.' },
        { t: 'h', text: 'La Intendencia Nacional de Bomberos del Perú (INBP)' },
        { t: 'p', html: 'La INBP es el organismo público ejecutor adscrito al Ministerio del Interior, con personería jurídica de derecho público interno y autonomía presupuestal, técnica, económica y administrativa. Ejerce la rectoría en prevención, control y extinción de incendios, atención de accidentes, rescate urbano y apoyo en incidentes con materiales peligrosos. Su Jefatura está a cargo del <strong>Intendente Nacional</strong>, designado por resolución suprema refrendada por el Ministro del Interior; normalmente es el Comandante General del CGBVP o quien este proponga.' },
        { t: 'p', html: 'La <strong>Dirección de la Escuela de Bomberos</strong> de la INBP es el centro de certificación: diseña y ejecuta los programas de instrucción, capacitación, especialización, calificación y certificación de bomberos y aspirantes.' }
      ],
      check: {
        q: '¿Cuál es el rango de edad para ser aspirante a bombero voluntario?',
        options: ['Mayor de 15 y menor de 31 años', 'Mayor de 18 y menor de 35 años', 'Mayor de 25 y menor de 45 años', 'Mayor de 15 y menor de 25 años'],
        answer: 0,
        explain: 'El aspirante es la persona natural mayor de 15 años y menor de 31 que se presenta voluntariamente a la Compañía o Estación de Bomberos Voluntarios. Los asimilados, en cambio, tienen entre 25 y 45 años.'
      }
    }
  ]
}]);
