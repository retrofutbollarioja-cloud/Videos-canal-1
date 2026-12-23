# Pasó de Verdad: cómo se hace cada vídeo

Canal de YouTube Shorts en español de España. Dos tipos de tema: **datos curiosos** que casi nadie sabe y **cosas que la gente cree que son de una manera y son de otra**. Humor amable, dibujos planos, 20-35 segundos.

## Preparar
`pip install --break-system-packages sherpa-onnx soundfile scipy playwright` (el navegador es google-chrome; ffmpeg ya está). El modelo de voz se descarga solo la primera vez.

## Pasos
1. **Tema.** Mira `registro.md` y no repitas. Haz las ideas aprobadas de `ideas.md`, en orden. Nunca uses las descartadas. Si se acaban las aprobadas, elige una de las propuestas y díselo a Illan al enviarle el vídeo. Que en una frase haga decir "¿en serio?".
2. **Comprobar.** Todo dato se contrasta con al menos dos fuentes fiables (universidades, museos, revistas científicas, National Geographic, Smithsonian, Britannica). Si los expertos discrepan, se dice o se cambia de tema. Fuentes en `guion.json`.
3. **Guion** (`episodios/NNN-nombre/guion.json`). 5-7 escenas, 45-70 palabras. La primera frase ES el dato sorprendente, sin saludo. Luego por qué, un detalle extra que sorprenda y un remate con gracia o una pregunta. Frases cortas, tono hablado. Las cifras van en número en el texto y en letra en `pronunciar`; ahí van también las palabras extranjeras escritas como suenan (`"wombat":"guómbat"`).
4. **Voz:** `python3 estudio/hacer.py episodios/NNN-nombre voz`. Siempre la voz del canal, elegida por Illan (Supertonic 3, voz 5, velocidad 1.08); ya está puesta en el programa, no cambiarla. Después, `... escuchar` transcribe lo que se oye: si una palabra sale mal, escríbela como suena en `pronunciar` o cambia la frase, y repite.
5. **Escenas** (`escenas.js`, `const A=[t=>..., ...]`, una función por escena, t = segundos desde que empieza). Usa `w(escena,'palabra',n)` para que cada cosa aparezca justo cuando se dice. Referencias: `episodios/008-camello/escenas.js` y `episodios/001-wombat/escenas_ejemplo.js`. Ayudas en `estudio/lib.js` (fondos, cube, head/body del wombat, tag, burst, bubbles, stars, tree, hills, grass...).
6. **Mirar:** `... fotos` y abrir la hoja; `... fotos 3.2 7.8` para instantes concretos. Corregir y repetir hasta que quede bien.
7. **Vídeo:** `... video` lo deja en `videos/NNN-nombre.mp4`. Sacar 4 fotogramas del mp4 y mirarlos; comprobar que hay audio y que dura 18-40 s.

## Estilo
- Dibujos propios en SVG: formas planas con degradados, ojos grandes, colores vivos, fondos morado-naranja, azul mar o los que pida el tema. Amarillo #ffc832 para carteles.
- Algo pasa en cada segundo: entradas con rebote, personajes que miran y reaccionan, contadores, zoom. Un chiste visual por escena.
- Cada vídeo tiene su personaje y sus fondos nuevos: nada de reutilizar las mismas escenas cambiando el texto (YouTube deja de pagar los canales repetitivos).
- El wombat con gafas es la mascota: aparece un momento en cada vídeo, normalmente al final.
- Texto en la zona segura: subtítulos en y=470 (los pone el programa); carteles entre y=650 y y=1500; nada importante por debajo de 1600 ni pegado al borde derecho.
- Nunca personajes conocidos, logos, personas reales reconocibles, ni copiar vídeos de otros canales. Nada de violencia, consejos de salud o dinero, política o religión.

## Publicar
- El mp4 se sube a este repositorio y su enlace es `https://raw.githubusercontent.com/retrofutbollarioja-cloud/Videos-canal-1/main/videos/NNN-nombre.mp4`.
- Metricool: marca 9121379, red youtube, tipo short, público, `madeForKids` false, `isAiGeneratedContent` false (son dibujos, no parece real), categoría EDUCATION. Título de menos de 70 letras con un emoji. Descripción de una o dos frases, una pregunta y 3 hashtags.
- Desde el 23-12-2026 Illan quiere que se publiquen solos 2 vídeos al día en YouTube e Instagram, a las mejores horas, solo de ideas que él haya aprobado; se le envían antes para que los vea.
- Buffer (organización "My organization") es la vía principal: 10 publicaciones en cola por canal y solo 1 al día en YouTube. Metricool gratis: 20 publicaciones al mes contando cada red por separado; se usa para el segundo de YouTube.
- Horas: YouTube 16:00 (Buffer) y 10:00 (Metricool); Instagram 10:00 y 18:00 (Buffer). Antes de programar, mirar lo que hay en los dos para no repetir.
- Apuntar cada vídeo en `registro.md`.
