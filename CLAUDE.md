# MRNT Class

App de una sola página (`index.html`, React sin build) publicada en GitHub Pages.

## Flujo de trabajo
- Después de subir la rama, **siempre** fusionar en `main` (merge `--no-ff`) y hacer push de `main`.

## Presentaciones del repaso
- Se agregan en el array `PRESENTATIONS` de `index.html` (usar `folder` para la carpeta, p. ej. `'3T 2026'`).
- Las referencias bíblicas clicables van en el array `verses` de cada slide.

## Versículos (Biblia)
- El texto de los versículos que se abren en la app vive en `BIBLE_VERSES` (`index.html`).
  **No se escribe a mano ni se busca en internet/Drive**: se genera con
  `python3 tools/biblia.py actualizar` después de agregar o cambiar referencias.
- Fuente: Biblia NVI en texto plano en `biblia/biblia.txt` (o la ruta en `BIBLIA_TXT`).
  Si no está, sacarla del repo **privado** `tomascanalesp/mrnt-biblia` (agregarlo a la
  sesión con `add_repo` y clonarlo en `biblia/`, que tiene el archivo `biblia.txt`).
  No usar Drive ni internet para los textos.
  Esa carpeta está en `.gitignore`: la NVI tiene derechos de autor y el repo es público,
  así que el texto completo **nunca** se sube a este repositorio.
- Consultar un pasaje: `python3 tools/biblia.py "Juan 3:16"`.

## Bachillerato bíblico (juego)
- Al agregar un juego nuevo, subir `APP_BUILD` y anotarlo en `sessions/<SID>/build` al iniciarlo (recarga las páginas viejas abiertas).
- Código en `index.html` (`BachiController`, constantes `BACHI_*`); estado en `sessions/<SID>/bachi`.
- Valida palabras con `bachillerato-dic.txt` (español + chilenismos) y `bachillerato-biblia.txt`
  (vocabulario de la Biblia: palabras sueltas, no el texto). Se regeneran con
  `python3 tools/bachillerato.py` (necesita `biblia/biblia.txt` para el segundo).
- Las listas cortas (personajes, lugares, animales, comidas, chilenismos) están a mano en `index.html`.

## Adivina la canción (juego)
- Código en `index.html` (`CancionController`, constantes `CANCION_*`); estado en `sessions/<SID>/cancion`.
- Las canciones van en `CANCION_SONGS` (título, alias, tipo, `youtubeId`, `inicio` y `coro` en segundos).
  Mientras se adivina nunca se muestra el video (solo un reproductor dibujado). En el coro, con el "karaoke"
  activado (`cancionAudio/video`, por defecto sí), el aparato que tiene la música muestra el video (letra si la trae).
  El reproductor usa www.youtube.com (no nocookie) para que una sesión con YouTube Premium quite los anuncios.
  No se guardan letras en el repo (derechos de autor).
  Solo se reproducen desde YouTube (no se descarga nada). Con `coro` desconocido se usa 50 s.
  Categorías de la lista: `CANCION_CATS` (por `tipo`/`grupo`) y `CANCION_TAG_IDS` (temas por id); `cd` pone una canción tema también en su CD.
- Quién escucha la música: `sessions/<SID>/cancionAudio` (`nadie` por defecto, `uno` = una persona, p. ej. la tele del salón, `pantalla`, `todos`).
- Los avisos grandes duran 5 s, se pueden cerrar y no se repiten. Los errores de audio (voz y música) los ve solo el admin, máx. 1 vez cada 10 min.

## Juegos de cartas (Pictonary, Emoji, Tabú, Quién soy)
- Listas en `index.html`: `PICTONARY_ITEMS` (también la usa Emoji; cada título necesita su entrada en `EMOJI_MAP`),
  `TABU_CARDS` y `QUIEN_SOY_PERSONAJES`. Todas las cartas llevan `dificultad`: `Fácil`, `Mediano`, `Difícil` o `Muy difícil`.
- El admin elige el nivel en Tabú, Quién soy y Emoji (`NivelSelector`, se guarda en `sessions/<SID>/<juego>/nivel`);
  Pictonary lo decide el dado (`DIFFICULTY_DIE_FACES`). Difícil y Muy difícil dan 3 min de dibujo.
- Las referencias bíblicas de las cartas se verifican contra la NVI con `python3 tools/biblia.py "<ref>"` (nombres con la ortografía NVI).
- `listas-juegos-biblicos.xlsx` es una copia para revisar las listas (no la lee la app): regenerarla si se cambian.
