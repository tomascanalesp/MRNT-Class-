// Genera las láminas de la lección 10 (4T 2026) con el estilo de la semana 8/9:
// JPG de fondo + íconos PNG animados + hotspots de versículos.
// Uso: node tools/make_4t_sem10_slides.js   → presentaciones/4t2026-sem10/ y tools/sem10_slides.js.txt
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'presentaciones/4t2026-sem10');
fs.mkdirSync(path.join(OUT, 'ic'), { recursive: true });
const SEM = 10, DIR = 'presentaciones/4t2026-sem10', V = 1;
const C = { gold: '#C98A2E', brown: '#7B4A2B', green: '#3F6B58', navy: '#2E2847' };
const VC = { gold: '#9A6420', brown: '#7B4A2B', green: '#3F6B58', navy: '#2E2847' };

const ICONS = {
  flame: 'M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z',
  book: 'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5zM4 21.5V4.5M9 7h7',
  staff: 'M8 22V8a4 4 0 0 1 8 0v1M16 9h-2',
  mega: 'M3 11v2a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1zM16 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  crown: 'M3 8l4 4 5-7 5 7 4-4-2 11H5z',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M17 11a3 3 0 1 0-1-5.8M18 14a5 5 0 0 1 3 5v1',
  church: 'M12 2v4M10 4h4M12 6l-6 5v10h12V11zM10 21v-5h4v5',
  ask: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
  heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z',
  cross: 'M12 3v18M6 9h12',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  scroll: 'M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  mount: 'M3 20l6-10 4 6 3-4 5 8z',
  chat: 'M4 4h16v12H9l-5 4z',
  check: 'M5 12l5 5 9-10',
  sprout: 'M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3 2-5 6-5 0 3-2 5-6 5z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
};
const ANIMS = ['float', 'nudge', 'wiggle', 'pulse'];

// v: [etiqueta visible, referencia exacta (clave de BIBLE_VERSES)]
const S = [
  { type: 'cover', kicker: 'Semana 10 · Resumen', title: 'Autoridad y relevancia<br>proféticas', verse: ['Éxodo 3–4', null],
    alt: 'Semana 10 · Autoridad y relevancia proféticas · Éxodo 3–4',
    note: 'Quién habla en nombre de Dios y con qué autoridad: Moisés, los profetas, Jesús y los profetas no canónicos.' },
  { kicker: 'Idea central', title: 'Hablan en nombre de Dios', sub: 'Éxodo 3–4 · Su autoridad no es propia: viene de quien los envía.',
    cards: [
      { c: 'gold', i: 'mega', h: 'Portavoces elegidos', n: 'Dios los llama y pone sus palabras en su boca.' },
      { c: 'green', i: 'flame', h: 'Autoridad inspirada', n: 'Se basa en la inspiración, no en estar o no en el canon bíblico.' },
      { c: 'navy', i: 'book', h: 'Bajo la Biblia', n: 'Ningún profeta está por encima de las Escrituras.' }],
    call: ['Autoridad delegada:', ' quien escucha a sus mensajeros, escucha a Cristo.'],
    alt: 'Idea central: los profetas hablan en nombre de Dios; su autoridad viene de él, no de ellos.',
    note: 'Pregunta de arranque: ¿qué autoridad tiene alguien que habla en nombre de otro?' },
  { kicker: 'Día 1 · Intro', title: 'Autoridad delegada', sub: 'La Biblia es la norma; ¿y los profetas que no escribieron libros?',
    cards: [
      { c: 'gold', i: 'book', h: 'La Biblia', v: [['Heb. 4:12', 'Hebreos 4:12'], ['Hech. 5:29', 'Hechos 5:29']], n: 'Regla de fe y práctica: nos llama a obedecer.' },
      { c: 'brown', i: 'scroll', h: 'Aceptar o rechazar', v: [['Jer. 36:22-27', 'Jeremías 36:22-27'], ['2 Rey. 22:10-13', '2 Reyes 22:10-13']], n: 'Ignorarla también es una forma de rechazo.' },
      { c: 'green', i: 'users', h: 'Profetas no canónicos', v: [['2 Sam. 12:7-14', '2 Samuel 12:7-14'], ['Efe. 4:12-13', 'Efesios 4:12-13'], ['Joel 2:28-31', 'Joel 2:28-31']], n: 'Natán no escribió libros y David aceptó su autoridad.' }],
    call: ['Su autoridad nace de la inspiración,', ' no de haber entrado en el canon.'],
    alt: 'Día 1: Autoridad delegada. La Biblia como norma y la autoridad de los profetas no canónicos (2 Sam. 12:7-14; Efe. 4:12-13; Joel 2:28-31).',
    note: 'Reflexión: ¿qué diferencia hay entre aceptar la Biblia de palabra y obedecerla?' },
  { kicker: 'Día 2 · Interioriza', title: 'Representantes de Dios', sub: 'Moisés: de príncipe a pastor, y de pastor a portavoz.',
    cards: [
      { c: 'gold', i: 'mount', h: 'Preparado en el desierto', v: [['Éxo. 2:11-15', 'Éxodo 2:11-15']], n: '40 años en palacio y 40 de pastoreo antes de hablar por Dios.' },
      { c: 'brown', i: 'ask', h: 'Reacio e inseguro', v: [['Éxo. 3:11-12', 'Éxodo 3:11-12'], ['Éxo. 4:1', 'Éxodo 4:1'], ['Éxo. 4:13', 'Éxodo 4:13']], n: 'Dios respondió cada excusa y prometió estar con él.' },
      { c: 'navy', i: 'users', h: 'Moisés y Aarón', v: [['Éxo. 4:14-17', 'Éxodo 4:14-17'], ['Éxo. 7:1-2', 'Éxodo 7:1-2']], n: 'Aarón, vocero de Moisés, como el profeta lo es de Dios.' }],
    call: ['Antes de hablar por Dios, hay que conocerlo:', ' a veces hace falta el silencio del desierto.'],
    alt: 'Día 2: Representantes de la autoridad divina. Moisés es llamado en Éxodo 3–4.',
    note: 'Preguntar: ¿qué te ha llamado Dios a hacer y cómo te estás preparando?' },
  { kicker: 'Día 3 · Interpreta', title: 'Autoridad organizativa', sub: 'Dios usa a los profetas para organizar a su pueblo y moverlo a la acción.',
    cards: [
      { c: 'gold', i: 'staff', h: 'Sacó a Israel', v: [['Ose. 12:13', 'Oseas 12:13']], n: 'Proteger y guiar al pueblo era parte esencial de su labor.' },
      { c: 'brown', i: 'shield', h: 'Guerra y crisis', v: [['Juec. 4:4-8', 'Jueces 4:4-8'], ['2 Crón. 20:14-20', '2 Crónicas 20:14-20']], n: 'Débora y Jahaziel dieron dirección, aliento y esperanza.' },
      { c: 'green', i: 'church', h: 'La iglesia primitiva', v: [['Hech. 13:1-2', 'Hechos 13:1-2'], ['Hech. 6:1-7', 'Hechos 6:1-7'], ['Tito 1:5', 'Tito 1:5']], n: 'El don profético la ayudó a organizarse y avanzar.' }],
    call: ['Ningún ámbito de la vida de Israel', ' escapaba a la guía de Dios por medio de sus mensajeros.'],
    alt: 'Día 3: Autoridad organizativa. Oseas 12:13; Jueces 4:4-8; 2 Crónicas 20:14-20; Hechos 13:1-2; 6:1-7; Tito 1:5.',
    note: 'Reflexión: ¿qué ventajas tiene formar parte de una iglesia organizada?' },
  { kicker: 'Día 4 · Investiga', title: 'Profetas no canónicos', sub: '¿Qué autoridad tienen los profetas que no escribieron libros de la Biblia?',
    cards: [
      { c: 'brown', i: 'scroll', h: 'Libros que ya no tenemos', v: [['Jos. 10:13', 'Josué 10:13'], ['1 Crón. 29:29', '1 Crónicas 29:29-30'], ['2 Crón. 9:29', '2 Crónicas 9:29'], ['2 Crón. 12:15', '2 Crónicas 12:15']], n: 'Hubo escritos proféticos que no están en la Biblia.' },
      { c: 'navy', i: 'sun', h: 'Grandes profetas sin libros', v: [['Luc. 7:28', 'Lucas 7:28'], ['Juan 8:56', 'Juan 8:56']], n: 'Juan el Bautista y Abraham: grandes, y sin libros bíblicos.' }],
    alt: 'Día 4: Profetas no canónicos. Josué 10:13; 1 Crónicas 29:29; 2 Crónicas 9:29; 12:15; Lucas 7:28; Juan 8:56.',
    note: 'Pedir que cada grupo busque una de las dos columnas.' },
  { kicker: 'Día 5 · Invita', title: 'La autoridad de Jesús', sub: '«Se me ha dado toda autoridad en el cielo y en la tierra» · Mateo 28:18',
    cards: [
      { c: 'gold', i: 'ask', h: '¿Quién te dio autoridad?', v: [['Mat. 21:23-27', 'Mateo 21:23-27']], n: 'Jesús respondió con una pregunta sobre Juan el Bautista.' },
      { c: 'brown', i: 'crown', h: 'Autoridad completa', v: [['Mar. 2:10-11', 'Marcos 2:10-11'], ['Luc. 8:22-25', 'Lucas 8:22-25'], ['Juan 5:25-29', 'Juan 5:25-29']], n: 'Perdona pecados, calma tormentas y juzga.' },
      { c: 'navy', i: 'cross', h: 'Quien lo rechaza', v: [['Luc. 10:16', 'Lucas 10:16'], ['Juan 17:2', 'Juan 17:2']], n: 'Rechazar a sus enviados es rechazar a Cristo y al Padre.' }],
    call: ['Una decisión personal:', ' se nota en cómo recibimos a quienes él envía.'],
    alt: 'Día 5: La autoridad divina de Jesús. Mateo 21:23-27; Lucas 10:16.',
    note: 'Reflexión: ¿cómo evitar caer en la incredulidad teniendo tantas razones para creer?' },
  { kicker: 'Día 6 · Implícate', title: 'Hablando con autoridad', sub: 'Elena G. de White: profeta posbíblica no canónica.',
    cards: [
      { c: 'gold', i: 'users', h: 'Tres grupos', n: 'Canónicos, no canónicos y posbíblicos no canónicos: todos igualmente inspirados.' },
      { c: 'brown', i: 'book', h: 'Bajo la Biblia', n: 'Sus escritos no se equiparan a la Biblia, pero hablan con autoridad y relevancia.' },
      { c: 'green', i: 'bulb', h: 'Para los últimos días', v: [['Joel 2:28-31', 'Joel 2:28-31'], ['Efe. 4:12-13', 'Efesios 4:12-13']], n: 'Los dones, incluido el de profecía, continúan hasta el fin.' }],
    call: ['Pecado, Jesús, gran conflicto y vida práctica:', ' temas centrales de sus mensajes.'],
    alt: 'Día 6: Hablando con autoridad. Elena G. de White, profeta posbíblica no canónica.',
    note: 'Sus escritos no forman parte de la Biblia, pero Dios los ha usado para guiar a su pueblo.' },
  { kicker: 'Día 7 · Inquiere', title: 'Para conversar en clase', sub: 'Preguntas para dialogar en grupo.',
    cards: [
      { c: 'gold', i: 'mega', h: 'Un portavoz de Dios', v: [['Éxo. 4:10-16', 'Éxodo 4:10-16'], ['Heb. 1:1-3', 'Hebreos 1:1-3']], n: '¿Qué aprendemos del llamado de Moisés? ¿Quién es el portavoz por excelencia?' },
      { c: 'brown', i: 'church', h: 'Autoridad organizativa', v: [['Ose. 12:13', 'Oseas 12:13'], ['Hech. 6:1-7', 'Hechos 6:1-7']], n: '¿Cómo guió Dios a su pueblo por medio de profetas?' },
      { c: 'navy', i: 'chat', h: 'No canónicos', v: [['1 Crón. 29:29', '1 Crónicas 29:29-30'], ['Luc. 7:28', 'Lucas 7:28']], n: '¿Tenían menos autoridad quienes no escribieron libros?' }],
    call: ['Reflexión personal:', ' ¿hasta qué punto tus palabras y acciones representan a Dios ante los demás?'],
    alt: 'Día 7: Para conversar en clase.',
    note: 'Buen momento para abrir la nube de palabras con una de las reflexiones.' },
  { type: 'end', kicker: 'Puntos clave para recordar', title: 'Lo que nos llevamos',
    items: [['mega', 'Dios llama a los profetas para que sean <b>sus portavoces</b>; Jesús, el portavoz supremo.'],
            ['church', 'Dios usó a los profetas para <b>guiar y organizar</b> a su pueblo, en ambos Testamentos.'],
            ['scroll', 'Las Escrituras afirman la autoridad de los <b>profetas no canónicos</b>.']],
    next: ['Manifestación profética en momentos cruciales', ' · ', ['Jueces 4–5', null]],
    alt: 'Lo que nos llevamos. Próxima semana: Manifestación profética en momentos cruciales · Jueces 4–5.' },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:ital,wght@0,400;0,700;1,400&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{width:1920px;height:1080px;position:relative;overflow:hidden;font-family:Lato,sans-serif;color:#1C1A38;background:#fff}
body.dark{background:#2E2847;color:#fff}
.k{position:absolute;left:96px;top:60px;font-weight:700;font-size:28px;letter-spacing:.2em;text-transform:uppercase;color:#C08A2E}
.t{position:absolute;left:96px;top:104px;font-family:'Playfair Display';font-weight:700;font-size:84px;line-height:1.15;color:#1C1A38;white-space:nowrap}
.dark .t{color:#fff}
.s{position:absolute;left:96px;top:250px;font-size:34px}
.wrap{position:absolute;left:0;right:0;top:326px}
.cards{margin:0 96px;display:flex;gap:54px;align-items:stretch}
.card{flex:1;background:#F3EEE6;border-radius:34px;padding:38px 42px 42px;min-height:425px}
.hd{display:flex;align-items:center;gap:30px;height:110px;margin-bottom:26px}
.dot{width:110px;height:110px;border-radius:50%;flex:none}
.hd b{font-size:38px;font-weight:700;line-height:1.15}
.v{font-weight:700;font-size:34px;line-height:58px;display:block;width:max-content}
.n{font-style:italic;font-size:30px;line-height:40px;color:#5B5675;margin-top:12px}
.card .v+.n{margin-top:10px}
.call{margin:42px 96px 0;background:#2E2847;color:#fff;border-radius:36px;padding:34px 48px;font-size:38px;line-height:50px}
.call b{color:#E8C47A;font-weight:700}
.f{position:absolute;left:96px;top:1016px;font-size:24px;color:#5B5675}
.pg{position:absolute;right:96px;top:1016px;font-size:24px;color:#5B5675}
.cover .t{top:300px;font-size:104px;line-height:1.1}
.cover .k{top:226px}
.cv{position:absolute;left:96px;top:650px;font-size:38px;line-height:66px}
.items{position:absolute;left:96px;top:298px}
.it{display:flex;align-items:center;gap:48px;height:126px;margin-bottom:56px;font-size:42px;line-height:54px}
.it b{color:#E8C47A;font-weight:700}
.it .dot{width:126px;height:126px;background:#C98A2E}
.nx{position:absolute;left:96px;top:906px;font-size:42px}
.nx b{color:#E8C47A}
`;

(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  const out = [];
  const rel = r => ({ x: +(r.x / 19.2).toFixed(3), y: +(r.y / 10.8).toFixed(3), w: +(r.width / 19.2).toFixed(3), h: +(r.height / 10.8).toFixed(3) });
  let ai = 0;
  for (let n = 0; n < S.length; n++) {
    const s = S[n], num = String(n + 1).padStart(2, '0');
    const dark = s.type === 'cover' || s.type === 'end';
    let h = `<style>${css}</style><body class="${dark ? 'dark' : ''} ${s.type === 'cover' ? 'cover' : ''}">`;
    h += `<div class="k">${esc(s.kicker)}</div><div class="t">${s.title}</div>`;
    if (s.type === 'cover') {
      h += `<div class="cv"><span class="v" id="vv" style="color:#fff;font-weight:400;display:inline-block">${esc(s.verse[0])}</span><br>InVerso · El don de profecía · Octubre–Diciembre 2026</div>`;
    } else if (s.type === 'end') {
      h += '<div class="items">' + s.items.map(([, t]) => `<div class="it"><div class="dot"></div><div>${t}</div></div>`).join('') + '</div>';
      h += `<div class="nx"><b>Próxima semana:</b> ${s.next[0]}${s.next[1]}<span id="vv" style="display:inline-block">${s.next[2][0]}</span></div>`;
    } else {
      h += `<div class="s">${esc(s.sub)}</div><div class="wrap"><div class="cards">`;
      for (const c of s.cards) {
        h += `<div class="card"><div class="hd"><div class="dot" style="background:${C[c.c]}"></div><b>${esc(c.h)}</b></div>`;
        for (const [lab] of (c.v || [])) h += `<span class="v" style="color:${VC[c.c]}">${esc(lab)}</span>`;
        h += `<div class="n">${esc(c.n)}</div></div>`;
      }
      h += '</div>';
      if (s.call) h += `<div class="call"><b>${esc(s.call[0])}</b>${esc(s.call[1])}</div>`;
      h += '</div>';
      h += `<div class="f">InVerso · El don de profecía · Semana ${SEM}</div><div class="pg">${n + 1}</div>`;
    }
    h += '</body>';
    await pg.setContent(h);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(400);
    // medidas
    const m = await pg.evaluate(() => {
      const r = e => { const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; };
      return {
        dots: [...document.querySelectorAll('.dot')].map(r),
        vs: [...document.querySelectorAll('.v, #vv')].map(r),
        call: document.querySelector('.call') ? r(document.querySelector('.call')) : null,
        cards: document.querySelector('.cards') ? r(document.querySelector('.cards')) : null,
      };
    });
    if (m.call && m.call.y + m.call.height > 1000) console.warn('⚠ callout muy abajo en lámina', n + 1, m.call.y + m.call.height);
    await pg.screenshot({ path: path.join(OUT, `${num}.jpg`), type: 'jpeg', quality: 90 });
    // íconos
    const iconNames = s.type === 'cover' ? ['flame'] : s.type === 'end' ? s.items.map(i => i[0]) : s.cards.map(c => c.i);
    const icons = [];
    for (let k = 0; k < iconNames.length; k++) {
      const file = `ic/${num}-${k + 1}.png`;
      const big = s.type === 'cover';
      const size = big ? 242 : (s.type === 'end' ? 69 : 61);
      const color = big ? '#C98A2E' : '#fff';
      const ip = await br.newPage({ viewport: { width: 122, height: 122 }, deviceScaleFactor: 1 });
      await ip.setContent(`<body style="margin:0;background:transparent"><svg width="122" height="122" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${big ? 1.2 : 1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[iconNames[k]]}"/></svg></body>`);
      await ip.screenshot({ path: path.join(OUT, file), omitBackground: true });
      await ip.close();
      let cx, cy;
      if (big) { cx = 1920 * 0.8; cy = 1080 * 0.78; } else { const d = m.dots[k]; cx = d.x + d.width / 2; cy = d.y + d.height / 2; }
      const a = ANIMS[ai++ % 4];
      icons.push([`${DIR}/${file}?v=${V}`, +((cx - size / 2) / 19.2).toFixed(3), +((cy - size / 2) / 10.8).toFixed(3), +(size / 19.2).toFixed(3), +(size / 10.8).toFixed(3), big ? 'pulse' : a]);
    }
    // versículos
    const verses = [], hotspots = [];
    let specs = [];
    if (s.type === 'cover') specs = [s.verse];
    else if (s.type === 'end') specs = [s.next[2]];
    else specs = s.cards.flatMap(c => c.v || []);
    specs.forEach(([, ref], j) => {
      if (!ref) return;
      const r = rel(m.vs[s.type === 'cover' || s.type === 'end' ? m.vs.length - 1 : j]);
      verses.push(ref);
      hotspots.push([ref, r.x, r.y, r.w, r.h]);
    });
    const o = { type: 's-image', src: `${DIR}/${num}.jpg?v=${V}`, icons, alt: s.alt };
    if (verses.length) { o.verses = verses; o.hotspots = hotspots; }
    if (s.note) o.note = s.note;
    out.push(o);
  }
  await br.close();
  fs.writeFileSync(path.join(__dirname, 'sem10_slides.json'), JSON.stringify(out, null, 1));
  console.log('ok', out.length);
})();
