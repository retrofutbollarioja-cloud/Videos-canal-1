# Pasó de Verdad: cómo se hace cada vídeo

Canal de YouTube Shorts en español de España. Dos tipos de tema: **datos curiosos** que casi nadie sabe y **cosas que la gente cree que son de una manera y son de otra**. Humor amable, dibujos planos, 20-35 segundos.

## Preparar
`pip install --break-system-packages sherpa-onnx soundfile scipy playwright` (el navegador es google-chrome; ffmpeg ya está). El modelo de voz se descarga solo la primera vez.

## Pasos
1. **Tema.** Mira `registro.md` y no repitas. Elige tú de la lista de `ideas.md`, variando de tema (que los dos del día no se parezcan). Nunca uses las descartadas, ni nada de sus libros o del campo. Cuando queden 6 o menos, añade 10 nuevas. Que en una frase haga decir "¿en serio?".
2. **Comprobar.** Todo dato se contrasta con al menos dos fuentes fiables (universidades, museos, revistas científicas, National Geographic, Smithsonian, Britannica). Si los expertos discrepan, se dice o se cambia de tema. Fuentes en `guion.json`.
3. **Guion** (`episodios/NNN-nombre/guion.json`). 5-7 escenas, 45-70 palabras. La primera frase ES el dato sorprendente, sin saludo. Luego por qué, un detalle extra que sorprenda y un remate con gracia o una pregunta. Frases cortas, tono hablado. Las cifras van en número en el texto y en letra en `pronunciar`; ahí van también las palabras extranjeras escritas como suenan (`"wombat":"guómbat"`).
4. **Voz:** `python3 estudio/hacer.py episodios/NNN-nombre voz`. Siempre la voz del canal, elegida por Illan (Supertonic 3, voz 5, velocidad 1.08); ya está puesta en el programa, no cambiarla. Después, `... escuchar` transcribe lo que se oye: si una palabra sale mal, escríbela como suena en `pronunciar` o cambia la frase, y repite.
5. **Escenas** (`escenas.js`, `const A=[t=>..., ...]`, una función por escena, t = segundos desde que empieza). Usa `w(escena,'palabra',n)` para que cada cosa aparezca justo cuando se dice. Referencias: `episodios/025-platano/escenas.js`, `episodios/022-unicornio/escenas.js` y `episodios/001-wombat/escenas_ejemplo.js`. Ayudas en `estudio/lib.js` (fondos, cube, head/body del wombat, tag, burst, bubbles, stars, tree, hills, grass...).
6. **Mirar:** `... fotos` y abrir la hoja; `... fotos 3.2 7.8` para instantes concretos. Corregir y repetir hasta que quede bien.
7. **Vídeo:** `... video` lo deja en `videos/NNN-nombre.mp4`. Sacar 4 fotogramas del mp4 y mirarlos; comprobar que hay audio y que dura 18-40 s.

## Estilo
- Dibujos propios en SVG: formas planas con degradados, ojos grandes, colores vivos, fondos morado-naranja, azul mar o los que pida el tema. Amarillo #ffc832 para carteles.
- Algo pasa en cada segundo: entradas con rebote, personajes que miran y reaccionan, contadores, zoom. Un chiste visual por escena.
- Cada vídeo tiene su personaje y sus fondos nuevos: nada de reutilizar las mismas escenas cambiando el texto (YouTube deja de pagar los canales repetitivos).
- El wombat con gafas es la mascota: aparece un momento en cada vídeo, normalmente al final.
- Texto en la zona segura: subtítulos en y=470 (los pone el programa); carteles entre y=650 y y=1500; nada importante por debajo de 1600 ni pegado al borde derecho.
- Nunca personajes conocidos, logos, personas reales reconocibles, ni copiar vídeos de otros canales. Nada de violencia, consejos de salud o dinero, política o religión.

## Publicar (desde el 24-12-2026)
Illan ha dejado en manos de Claude elegir los temas y las horas, y publicar sin preguntar. Su única condición: **al terminar cada día, YouTube e Instagram tienen los mismos vídeos.** Dos vídeos al día, sin pasar de dos.

- El mp4 se sube a este repositorio (rama main) y su enlace es `https://raw.githubusercontent.com/retrofutbollarioja-cloud/Videos-canal-1/main/videos/NNN-nombre.mp4`.
- Cada día lleva una pareja de vídeos A y B (hora de Madrid):
  - A: YouTube 10:00 por **Zernio** · Instagram 10:00 por **Buffer**
  - B: YouTube 16:00 por **Zernio** · Instagram 18:00 por **Buffer**
  - (El 25-12 el orden de Instagram va cambiado; da igual, son los mismos dos.)
- Título de menos de 70 letras con un emoji. Descripción de una frase, una pregunta y 3 hashtags. En Instagram: título, línea en blanco, descripción, línea en blanco, hashtags.
- Siempre: público, no para niños, marcado como hecho con IA, categoría 27 (Education).

### Buffer
Organización `6b2c40ef1053966a7fc4f89c`. YouTube `6b2c415401be4a856cd061f1`, Instagram `6b2c414301be4a856cd0615e`. Gratis: 10 programados por canal (justo 5 días de Instagram) y 1 al día en YouTube.
**YouTube, siempre por Zernio (los dos):** el 24-12 Buffer rechazó el segundo del día por su límite diario, seguramente porque también cuenta el subido por Zernio. Los de YouTube que quedan en Buffer (borradores y el error del toro) son copias viejas: no publicarlos.
`upload_asset` con la url, y `create_post` con mode customScheduled, dueAt con zona, schedulingType automatic, assets [{video:{id}}] y metadata:
- youtube (solo de reserva): {type:"short", title, categoryId:"27", privacy:"public", madeForKids:false, isAiGenerated:true}
- instagram: {type:"reel", shouldShareToFeed:true, isAiGenerated:true}

### Zernio
YouTube `6b2ce97b8f54143cf9964113`. No conectar más cuentas (la tercera se paga) ni usar `support_ask` (de pago).
1. `posts_create` con is_draft true, platform youtube, account_id, title, content y media_urls.
2. `call_tool` con name `posts_update_post` y arguments {post_id, is_draft:false, scheduled_for (ISO con zona), timezone:"Europe/Madrid", tags, platforms:[{platform:"youtube", accountId, platformSpecificData:{title, visibility:"public", categoryId:"27", madeForKids:false, containsSyntheticMedia:true}}]}.

### Metricool
Marca 9121379. Gratis: 20 publicaciones al mes contando cada red por separado. Solo de reserva, si falla otro. Sus borradores y los de Buffer en YouTube son copias viejas: no publicarlos.

### Antes de programar
Mirar `list_posts` de Buffer y `posts_list` de Zernio y no repetir ningún vídeo en la misma red. Apuntar todo en `registro.md`.

## Qué funciona (se mira los lunes)
- 28-12-2026: lo más visto en YouTube son los flamencos (5.035), la Muralla y la Luna (4.471), el unicornio (2.481) y las nutrias (2.407), y el vídeo de las 16:00 superó al de las 10:00 los tres días completos (25 al 27); en Instagram gustan más el toro, la miel, la Muralla y el oso polar. Flojos: cruasán y color naranja. Conclusión (aún con pocos datos): animales, espacio y mitos que todos creen; menos origen de palabras y comidas, y el tema más fuerte del día a las 16:00.
