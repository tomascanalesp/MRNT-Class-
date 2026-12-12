// Genera las láminas de la lección 11 (4T 2026) con el estilo de la semana 8/9:
// JPG de fondo + íconos PNG animados + hotspots de versículos.
// Uso: node tools/make_4t_sem11_slides.js   → presentaciones/4t2026-sem11/ y tools/sem11_slides.js.txt
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'presentaciones/4t2026-sem11');
fs.mkdirSync(path.join(OUT, 'ic'), { recursive: true });
const SEM = 11, DIR = 'presentaciones/4t2026-sem11', V = 1;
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
  rainbow: 'M3 18a9 9 0 0 1 18 0M6.5 18a5.5 5.5 0 0 1 11 0M10 18a2 2 0 0 1 4 0',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
};
const ANIMS = ['float', 'nudge', 'wiggle', 'pulse'];

// v: [etiqueta visible, referencia exacta (clave de BIBLE_VERSES)]
const S = [
  { type: 'cover', kicker: 'Semana 11 · Resumen', title: 'Manifestación profética<br>en momentos cruciales', verse: ['Jueces 4–5', null],
    alt: 'Semana 11 · Manifestación profética en momentos cruciales · Jueces 4–5' },
  { kicker: 'Idea central', title: 'Dios revela sus planes', sub: '«Nada hace Dios, el Señor, sin revelar su secreto a sus siervos los profetas»',
    cards: [
      { c: 'gold', i: 'mega', h: 'Avisa antes de actuar', v: [['Amós 3:7', 'Amós 3:7']], n: 'En cada momento crucial, Dios habló primero por sus profetas.' },
      { c: 'green', i: 'heart', h: 'Se apresura a perdonar', n: 'Si el pueblo se arrepiente, su advertencia se convierte en salvación.' },
      { c: 'navy', i: 'bulb', h: 'Sigue hablando hoy', v: [['Joel 2:28-31', 'Joel 2:28-31']], n: 'Es razonable que hable a su pueblo también en los últimos días.' }],
    call: ['Dios nos ama tanto', ' que no actúa sin avisarnos antes.'],
    alt: 'Idea central: Dios revela sus planes por medio de sus profetas antes de actuar (Amós 3:7).' },
  { kicker: 'Día 1 · Intro', title: 'Advertencia antes del diluvio', sub: 'Noé, «pregonero de justicia», en un mundo que se había olvidado de Dios.',
    cards: [
      { c: 'brown', i: 'eye', h: 'Un mundo corrompido', v: [['Gén. 6:5-7', 'Génesis 6:5-7']], n: 'La maldad llegó a tal punto que Dios anunció el juicio.' },
      { c: 'gold', i: 'mega', h: 'Pregonero de justicia', v: [['Heb. 11:7', 'Hebreos 11:7'], ['2 Ped. 2:5', '2 Pedro 2:5'], ['Gén. 6:9', 'Génesis 6:9']], n: '120 años construyendo el arca y advirtiendo a todos.' },
      { c: 'green', i: 'rainbow', h: 'La promesa del arcoíris', v: [['Gén. 9:8-17', 'Génesis 9:8-17']], n: 'Cada arcoíris recuerda que Dios cumple sus promesas.' }],
    call: ['Dios advierte antes del juicio', ' y abre una puerta de salvación para todos.'],
    alt: 'Día 1: Advertencia antes del diluvio. Noé, pregonero de justicia (Heb. 11:7; 2 Ped. 2:5; Gén. 6:9).' },
  { kicker: 'Día 2 · Interioriza', title: 'Una madre en Israel', sub: 'Débora: profetisa y jueza en tiempos de opresión · Jueces 4–5',
    cards: [
      { c: 'brown', i: 'users', h: 'Jueces y profetas', v: [['Juec. 2:16-19', 'Jueces 2:16-19']], n: 'Dios levantó líderes para librar a Israel y renovar el pacto.' },
      { c: 'gold', i: 'flame', h: '«¡Levántate!»', v: [['Juec. 4:4-10', 'Jueces 4:4-10'], ['Juec. 4:14', 'Jueces 4:14']], n: 'Animó a Barac a dejar sus dudas y confiar en Dios.' },
      { c: 'navy', i: 'crown', h: 'La gloria es de Dios', v: [['Juec. 5:1-5', 'Jueces 5:1-5']], n: 'Tras la victoria, condujeron al pueblo a alabar al Señor.' }],
    call: ['Verdadero liderazgo espiritual:', ' llevar a otros a confiar en Dios y darle la gloria.'],
    alt: 'Día 2: Una madre en Israel. Débora, profetisa y jueza (Jueces 4:4-16; 5:1-5).' },
  { kicker: 'Día 3 · Interpreta', title: 'De los reyes al exilio', sub: 'Un profeta tras otro, advertencia tras advertencia.',
    cards: [
      { c: 'gold', i: 'flame', h: 'Elías en el Carmelo', v: [['1 Rey. 18:17-21', '1 Reyes 18:17-21'], ['1 Rey. 18:38-39', '1 Reyes 18:38-39']], n: '«¿Hasta cuándo van a seguir indecisos?» Fuego del cielo.' },
      { c: 'brown', i: 'scroll', h: 'Llamados al arrepentimiento', v: [['2 Crón. 36:15', '2 Crónicas 36:15'], ['Isa. 59:1-4', 'Isaías 59:1-4'], ['Neh. 9:30', 'Nehemías 9:30']], n: 'Durante siglos Dios suplicó a su pueblo que volviera.' },
      { c: 'green', i: 'sprout', h: 'Esperanza en el exilio', v: [['Mat. 23:37', 'Mateo 23:37'], ['Isa. 59:20', 'Isaías 59:20']], n: 'Aun en Babilonia envió a Ezequiel y Daniel.' }],
    call: ['Dios no los castigó a la primera:', ' «¡Cuántas veces quise juntar a tus hijos…!»'],
    alt: 'Día 3: De los reyes al exilio. Elías (1 Rey. 18:21, 38-39); Isaías 59:1-4; Nehemías 9:30.' },
  { kicker: 'Día 4 · Investiga', title: '¿Por qué revela sus secretos?', sub: '¿Qué dicen estos pasajes sobre por qué Dios habla por medio de profetas?',
    cards: [
      { c: 'gold', i: 'heart', h: 'Su estrecha relación con nosotros', v: [['Gén. 18:17-19', 'Génesis 18:17-19'], ['Amós 3:2, 7', 'Amós 3:2, 7'], ['Juan 15:15', 'Juan 15:15']], n: 'Dios trata a su pueblo como amigos, no como siervos.' },
      { c: 'navy', i: 'eye', h: 'Los misterios revelados', v: [['Rom. 16:25-27', 'Romanos 16:25-27'], ['Efe. 3:3-5', 'Efesios 3:3-5'], ['Sal. 78:1-7', 'Salmo 78:1-7']], n: 'Lo que estuvo oculto, Dios lo da a conocer a su iglesia.' }],
    alt: 'Día 4: ¿Por qué Dios revela sus secretos? Génesis 18:17-19; Amós 3:2, 7; Juan 15:15; Romanos 16:25-27; Efesios 3:3-5; Salmo 78:1-7.' },
  { kicker: 'Día 5 · Invita', title: 'Un profeta para la espera', sub: 'Juan en Patmos: «Yo, Juan, soy el que oyó y vio estas cosas» · Apoc. 22:8',
    cards: [
      { c: 'gold', i: 'scroll', h: 'Escribe lo que ves', v: [['Apoc. 1:1-3', 'Apocalipsis 1:1-3'], ['Apoc. 1:19', 'Apocalipsis 1:19']], n: 'Dichoso el que lee y escucha esta profecía.' },
      { c: 'brown', i: 'sun', h: '¡Viene con las nubes!', v: [['Hech. 1:10-11', 'Hechos 1:10-11'], ['Apoc. 1:7', 'Apocalipsis 1:7']], n: 'La iglesia esperaba: Jesús volverá, pero ¿cuándo?' },
      { c: 'navy', i: 'shield', h: 'Testigos fieles', v: [['Apoc. 1:9', 'Apocalipsis 1:9'], ['Apoc. 19:10', 'Apocalipsis 19:10']], n: 'Esperamos dando testimonio de Jesús en nuestra vida.' }],
    call: ['Hemos recibido mucha luz:', ' ¿qué responsabilidad trae eso para nosotros?'],
    alt: 'Día 5: Un profeta para el tiempo de espera. Apocalipsis 1:1-3.' },
  { kicker: 'Día 6 · Implícate', title: 'La voz profética', sub: 'Elena G. de White: mensajera de Dios en momentos críticos.',
    cards: [
      { c: 'gold', i: 'heart', h: '1844 · Consuelo', n: 'Tras el gran chasco, su primera visión animó a los creyentes decepcionados.' },
      { c: 'green', i: 'church', h: '1863 · Iglesia y salud', v: [['Apoc. 14:6-12', 'Apocalipsis 14:6-12']], n: 'Impulsó la organización de la iglesia y la reforma pro salud.' },
      { c: 'navy', i: 'book', h: '1870-1903 · Educación y gracia', n: 'Educación integral, justificación por la fe y reorganización de la iglesia.' }],
    call: ['La iglesia, tal como la conocemos,', ' no existiría sin su ministerio profético.'],
    alt: 'Día 6: La voz profética. Elena G. de White en momentos críticos del movimiento adventista.' },
  { kicker: 'Día 7 · Inquiere', title: 'Para conversar en clase', sub: 'Preguntas para dialogar en grupo.',
    cards: [
      { c: 'gold', i: 'mega', h: 'Momentos cruciales', v: [['Heb. 11:7', 'Hebreos 11:7'], ['Juec. 4:14', 'Jueces 4:14']], n: '¿Cómo usó Dios a los profetas para advertir y salvar?' },
      { c: 'brown', i: 'flame', h: 'Volver a la fidelidad', v: [['1 Rey. 18:18-21', '1 Reyes 18:18-21'], ['Joel 2:28-31', 'Joel 2:28-31']], n: '¿Qué importancia tiene la voz profética hoy?' },
      { c: 'navy', i: 'chat', h: 'Un Dios que insiste', v: [['Neh. 9:30', 'Nehemías 9:30'], ['Mat. 23:37', 'Mateo 23:37']], n: '¿Por qué siguió enviando profetas aunque no escuchaban?' }],
    call: ['Reflexión personal:', ' ¿dónde estarías si Dios no fuera tan paciente y amoroso?'],
    alt: 'Día 7: Para conversar en clase.' },
  { type: 'end', kicker: 'Puntos clave para recordar', title: 'Lo que nos llevamos',
    items: [['mega', 'Dios envía profetas en <b>momentos cruciales</b> para revelar sus planes.'],
            ['bulb', 'Dios vuelve a usar el don profético <b>en los últimos días</b> para guiar a su pueblo.'],
            ['heart', 'Comparte sus pensamientos por su <b>estrecha relación</b> con nosotros.']],
    next: ['Revelaciones proféticas del fin de los tiempos', ' · ', ['Hechos 2:1-21', null]],
    alt: 'Lo que nos llevamos. Próxima semana: Revelaciones proféticas del fin de los tiempos · Hechos 2:1-21.' },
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
    const iconNames = s.type === 'cover' ? ['rainbow'] : s.type === 'end' ? s.items.map(i => i[0]) : s.cards.map(c => c.i);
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
  fs.writeFileSync(path.join(__dirname, 'sem11_slides.json'), JSON.stringify(out, null, 1));
  console.log('ok', out.length);
})();
