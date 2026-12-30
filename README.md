# PRE-ESBAS · Academia del Aspirante CGBVP

Academia interactiva para preparar el examen de aspirantes a bombero voluntario del CGBVP (Perú), construida a partir de la **Guía de Preparación para Aspirantes a Bombero · R.D. N.° 006-2025 CGBVP/DIGEFA**.

Seis módulos, 37 lecciones, 100 preguntas con solucionario, evaluación permanente, **trivias relámpago**, cuaderno de errores, historietas con cámara de cine, simuladores de EPRA y ventilación, y un banco de preguntas en PDF listo para imprimir.

![Portada de la academia](docs/img/portada.jpg)

## Qué incluye

- **Cursos**: los 6 módulos de la guía (historia y estructura, mangueras y pitones, EPRA/SCBA, ventilación, cuerdas y nudos, primeros auxilios) con 37 lecciones, comprobación de comprensión en cada una y +40 XP al completarla.
- **Evaluación permanente**:
  - Quiz de módulo: 8 preguntas, corrección inmediata, nota mínima 70 %.
  - Simulacro final: 40 preguntas (8/8/8/6/6/4 por módulo), 40 minutos, sin correcciones hasta entregar.
  - Cuaderno de errores: cada fallo entra al cuaderno y sale cuando vuelves a acertar; repaso de todos o de una sola pregunta.
  - Historial de intentos con revisión pregunta por pregunta y desglose por módulo o tema.
- **Gamificación**: XP, niveles (Aspirante → Leyenda), racha de estudio y reanudación de evaluaciones en pausa.
- **Trivias relámpago**: preguntas cronometradas (15 s) con alternativa múltiple y verdadero o falso. 3 vidas, comodín 50/50, racha multiplicadora hasta x3, récords por módulo y un reto relámpago mixto de 12 preguntas.
- **Historietas**: 6 historias de 4 viñetas en SVG, con modo **Cámara 35 mm** (paneo, zoom, grano y formato de cine) que se puede activar o desactivar.
- **Laboratorio**: manómetro del EPRA con alarma EOSTI al 33 % y simulador de ventilación positiva vs. extracción.
- **Animaciones**: [anime.js](https://animejs.com) v4 incluido localmente (sin CDN), con respeto a `prefers-reduced-motion`.
- **PDF**: [Banco de preguntas](assets/pdf/Banco_Preguntas_Aspirantes_CGBVP.pdf) de 58 páginas con 100 preguntas, hoja de respuestas, clave rápida y solucionario comentado con la página exacta de la guía.

![Historietas con cámara 35 mm](docs/img/historietas-camara.jpg)

## Demo en línea

- **Aplicación web:** <https://pre-esbas-academia.vercel.app>
- **Código fuente:** <https://github.com/jhoedmon21/pre-esbas-academia>
- **PDF del banco de preguntas:** <https://pre-esbas-academia.vercel.app/assets/pdf/Banco_Preguntas_Aspirantes_CGBVP.pdf>

## Cómo usarla

No requiere compilación ni conexión a internet:

```bash
# Opción 1: abrir index.html directamente en el navegador
# Opción 2: servir la carpeta con cualquier servidor estático
python -m http.server 8080
# luego abrir http://localhost:8080
```

El progreso se guarda en `localStorage` del navegador (clave `preesbas_v1`).

## Estructura

```
index.html                 Shell de la aplicación (carga de scripts y estilos)
assets/css/styles.css      Diseño completo (tema claro, responsive, impresión)
assets/js/app.js           Router hash, vistas, motor de evaluación, simuladores
assets/js/motion.js        Capa de animación con anime.js (portada, quiz, resultado, cámara 35 mm)
assets/js/art.js           Ilustraciones, iconos y escenas SVG de las historietas
assets/js/data-m1..m6.js   Contenido de los 6 módulos y sus 37 lecciones
assets/js/questions.js     Banco de 100 preguntas (generado desde datos/preguntas.json)
assets/js/trivia.js        Datos de las trivias relámpago (36 V/F, rangos, configuración)
assets/js/comics.js        Guiones de las 6 historietas
assets/vendor/anime.umd.min.js  anime.js v4.1.4 (MIT)
assets/pdf/                Banco de preguntas en PDF
datos/preguntas.json       Fuente editable del banco de preguntas
generar_pdf.py             Generador del PDF (ReportLab + PyMuPDF)
tools/                     Pruebas Playwright y documentación de anime.js
docs/img/                  Capturas para este README
```

## Evaluación: cómo se calcula

| Acción | XP |
| --- | --- |
| Completar una lección | +40 |
| Acertar la comprobación en el primer intento | +15 |
| Quiz de módulo | +20, +50 si aprueba, +30 si es perfecto |
| Simulacro final | +30, +150 si aprueba, +50 si es perfecto |
| Repaso de errores | +15, +5 por error corregido, +10 si aprueba |
| Trivia completada | puntos ÷ 20 + 40 XP si es perfecta |

Las preguntas de los quizzes se eligen al azar dando prioridad a las que están en tu cuaderno de errores, y las opciones se mezclan en cada intento.

## Trivias relámpago

- **Reto relámpago**: 12 preguntas de todos los módulos (MC + V/F).
- **Trivias por módulo**: 8 preguntas, 6 de alternativa múltiple del banco oficial y 2 de verdadero o falso.
- **Puntuación**: 100 pts base por acierto + hasta 50 pts de velocidad, multiplicados por la racha (x1.25, x1.5… hasta x3).
- **Vidas**: 3. Un fallo o tiempo agotado pierde una vida y reinicia la racha.
- **Comodín**: una vez por ronda puedes eliminar dos opciones incorrectas en una pregunta de alternativa múltiple.
- **Revisión**: al terminar ves cada fallo con la respuesta correcta, tu respuesta, explicación y página de la guía.

## Desarrollo

```bash
pip install reportlab pymupdf pillow playwright
python generar_pdf.py            # regenera el PDF del banco de preguntas
python tools/smoke_test.py       # 54 comprobaciones funcionales (requiere Chrome)
python tools/motion_test.py      # 42 comprobaciones de animación y cámara 35 mm
python tools/trivia_test.py      # 35 comprobaciones del modo Trivias relámpago
python tools/live_check.py       # 17 comprobaciones contra el sitio publicado en Vercel
```

Las pruebas usan Playwright con Chrome instalado y esperan el servidor en `http://127.0.0.1:8765` (`python -m http.server 8765 --bind 127.0.0.1`).

## Créditos y alcance

- Material de preparación académica elaborado a partir de la Guía de Preparación para Aspirantes a Bombero (R.D. N.° 006-2025 CGBVP/DIGEFA). **No es un examen oficial** ni reproduce preguntas del proceso de selección; la referencia normativa es la guía oficial del CGBVP y las disposiciones de la INBP.
- [anime.js](https://github.com/juliangarnier/anime) v4 (MIT). Tipografías Manrope y Barlow Condensed (SIL Open Font License).
- El PDF original de la guía no se redistribuye en este repositorio.
