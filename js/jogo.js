/* ===================== REGRAS DO JOGO =====================
   estado, mesa, jogadas, toques de Malik e computador */

let S = null, demoSeen = false, firstGame = true, idleTimer = null;
const alive = st => st === S;

/* ---------------- estado e mesa ---------------- */
/* a demonstração usa sempre as mesmas palavras e posições, para a mão fantasma acertar e errar onde deve */
const DEMO = {
  objs:  ["escola","caneta","caderno","professor","mochila","computador"],
  blue:  ["mochila","escola","computador","caneta","professor","caderno"],
  green: ["caderno","professor","escola","mochila","computador","caneta"]
};
function newState(demo) {
  // cada partida sorteia suas palavras; azuis e verdes são as mesmas, em ordens diferentes
  const cs = demo ? DEMO.objs : shuffle(C.slice()).slice(0, PALAVRAS_POR_PARTIDA);
  S = {
    demo, turn: 0, phase: "idle", busy: true, sel: null, blueSel: null,
    rig: !demo && firstGame,
    players: [0, 1].map(p => ({ objs: cs.slice(p * 3, p * 3 + 3).map(c => ({ c, done: false })), trios: 0 })),
    blue: (demo ? DEMO.blue : shuffle(cs.slice())).map(c => ({ c, up: false, gone: false })),
    green: (demo ? DEMO.green : shuffle(cs.slice())).map(c => ({ c, up: false, gone: false })),
    mem: { blue: {}, green: {} }
  };
  build();
}
function build() {
  [0, 1].forEach(p => {
    const hand = $("#hand" + p), sc = $("#sc" + p);
    hand.innerHTML = ""; sc.innerHTML = "";
    $("#av" + p).innerHTML = AV[p];
    S.players[p].objs.forEach((o, k) => {
      o.el = makeCard("obj", o.c);
      o.el.addEventListener("click", () => humanObj(p, k));
      hand.appendChild(o.el);
      const s = document.createElement("div"); s.className = "slot"; s.innerHTML = OBJ[o.c];
      o.slot = s; sc.appendChild(s);
    });
  });
  ["blue", "green"].forEach(row => {
    const box = row === "blue" ? $("#rowBlue") : $("#rowGreen");
    box.innerHTML = "";
    S[row].forEach((x, i) => {
      x.el = makeCard(row, x.c);
      x.el.addEventListener("click", () => humanRow(row, i));
      box.appendChild(x.el);
    });
  });
  setActive(-1); updateCan(); sizeIt();
}
function setActive(p) {
  $("#z0").classList.toggle("active", p === 0);
  $("#z1").classList.toggle("active", p === 1);
}
function updateCan() {
  document.querySelectorAll(".card.can").forEach(e => e.classList.remove("can"));
  $("#rowBlue").classList.toggle("dim", S.phase !== "blue");
  $("#rowGreen").classList.toggle("dim", S.phase !== "green");
  if (S.demo || S.turn !== 0 || S.busy) return;
  if (S.phase === "obj") S.players[0].objs.forEach(o => !o.done && o.el.classList.add("can"));
  if (S.phase === "blue") S.blue.forEach(x => !x.up && !x.gone && x.el.classList.add("can"));
  if (S.phase === "green") S.green.forEach(x => !x.up && !x.gone && x.el.classList.add("can"));
}
const curObj = () => S.players[S.turn].objs[S.sel];

/* ---------------- memória do computador ---------------- */
function botSee(row, i) { if (Math.random() < 0.75) S.mem[row][i] = S[row][i].c; }
function known(row, c) { for (const i in S.mem[row]) if (S.mem[row][i] === c && !S[row][i].gone) return +i; return null; }
function guess(row) {
  let opts = S[row].map((x, i) => i).filter(i => !S[row][i].gone && S.mem[row][i] === undefined);
  if (!opts.length) opts = S[row].map((x, i) => i).filter(i => !S[row][i].gone);
  return opts[Math.floor(Math.random() * opts.length)];
}
function swapConcept(row, i, c) {
  const j = S[row].findIndex(x => x.c === c);
  if (j < 0 || j === i) return;
  const a = S[row][i], b = S[row][j];
  [a.c, b.c] = [b.c, a.c];
  setFront(a.el, row, a.c); setFront(b.el, row, b.c);
  delete S.mem[row][i]; delete S.mem[row][j];
}

/* ---------------- ações (usadas por Malik, pelo computador e pela demonstração) ---------------- */
function pickObj(p, k) {
  hideGhost();
  S.sel = k; S.players[p].objs[k].el.classList.add("sel");
  S.phase = "blue"; updateCan(); armIdle();
}
async function pickBlue(i) {
  const st = S; S.busy = true; updateCan(); hideGhost();
  const o = curObj(), b = S.blue[i];
  if (S.rig && S.turn === 0 && b.c !== o.c) swapConcept("blue", i, o.c);
  b.up = true; b.el.classList.add("up"); botSee("blue", i);
  await wait(T.flip); if (!alive(st)) return;
  if (b.c === o.c) {
    mark(b.el, "ok"); await wait(T.okBeat); if (!alive(st)) return;
    const att = document.createElement("span"); att.className = "att"; att.style.opacity = "0";
    att.appendChild(staticFront("blue", b.c));
    o.el.appendChild(att);
    const r = att.getBoundingClientRect();
    clearMarks();
    const fly = flyTo(b.el, r);
    b.el.classList.add("lifted");
    await fly; if (!alive(st)) return;
    att.style.opacity = "1";
    S.blueSel = i; S.phase = "green"; S.busy = false; updateCan(); armIdle();
  } else {
    mark(b.el, "bad"); shake(b.el); vibrate(120);
    await wait(T.blueHold); if (!alive(st)) return;
    clearMarks(); b.up = false; b.el.classList.remove("up");
    await wait(T.flip); if (!alive(st)) return;
    endTurn();
  }
}
async function pickGreen(j) {
  const st = S; S.busy = true; updateCan(); hideGhost();
  const o = curObj(), g = S.green[j], b = S.blue[S.blueSel];
  if (S.rig && S.turn === 0 && g.c !== o.c) swapConcept("green", j, o.c);
  g.up = true; g.el.classList.add("up"); botSee("green", j);
  await wait(T.flip); if (!alive(st)) return;
  const front = g.el.querySelector(".front");
  if (g.c === o.c) {
    mark(g.el, "ok"); await wait(T.okBeat); if (!alive(st)) return;
    clearMarks();
    await trio(o, b, g); return;
  }
  mark(g.el, "bad"); shake(g.el); vibrate(120);
  await playSign(front); if (!alive(st)) return;      // o sinal errado passa uma vez inteira
  await wait(T.afterSign); if (!alive(st)) return;
  clearMarks(); stopSign(front);
  g.up = false; g.el.classList.remove("up");
  b.up = false; b.el.classList.remove("lifted", "up");
  const att = o.el.querySelector(".att"); if (att) att.remove();
  await wait(T.flip); if (!alive(st)) return;
  endTurn();
}
async function trio(o, b, g) {
  const st = S, p = S.turn;
  const set = $("#trioSet");
  set.innerHTML = ""; set.style.transform = ""; set.style.opacity = "1";
  set.appendChild(staticFront("obj", o.c));
  set.appendChild(staticFront("blue", b.c));
  const sf = staticFront("green", g.c); set.appendChild(sf);
  $("#overlay").classList.add("show");
  await wait(350); if (!alive(st)) return;
  await playSign(sf); if (!alive(st)) return;          // o sinal do trio passa uma vez inteira
  await wait(T.trioHold); if (!alive(st)) return;
  const a = set.getBoundingClientRect(), r = o.slot.getBoundingClientRect();
  set.style.transform = `translate(${r.left - a.left}px,${r.top - a.top}px) scale(${r.height / a.height})`;
  set.style.opacity = ".2";
  await wait(T.fly); if (!alive(st)) return;
  $("#overlay").classList.remove("show"); stopSign(sf);
  [b, g].forEach(x => { x.gone = true; x.up = false; x.el.classList.remove("up", "lifted"); x.el.classList.add("gone"); });
  o.done = true; o.el.classList.remove("sel"); o.el.classList.add("gone");
  const att = o.el.querySelector(".att"); if (att) att.remove();
  o.slot.classList.add("full");
  S.players[p].trios++;
  if (S.players[p].trios === 3 && !S.demo) { await wait(600); if (alive(st)) win(p); return; }
  endTurn();
}
async function endTurn() {
  const st = S;
  S.busy = true; clearIdle(); hideGhost();
  document.querySelectorAll(".card.sel").forEach(e => e.classList.remove("sel"));
  if (S.turn === 0) S.rig = false;
  S.sel = null; S.blueSel = null; S.phase = "idle";
  S.turn = 1 - S.turn; updateCan();
  await startTurn(st);
}
async function startTurn(st) {
  if (!alive(st)) return;
  S.phase = "obj"; setActive(S.turn);
  const z = $("#z" + S.turn); z.classList.remove("intro"); void z.offsetWidth; z.classList.add("intro");
  await wait(T.turnIntro); if (!alive(st)) return;
  if (S.demo) return;
  if (S.turn === 1) { botTurn(); return; }
  S.busy = false; updateCan(); armIdle();
}

/* ---------------- toques de Malik ---------------- */
const canHuman = () => S && !S.demo && S.turn === 0 && !S.busy;
function humanObj(p, k) { if (p !== 0 || !canHuman() || S.phase !== "obj" || S.players[0].objs[k].done) return; pickObj(0, k); }
function humanRow(row, i) {
  if (!canHuman() || S.phase !== row) return;
  const x = S[row][i]; if (x.up || x.gone) return;
  row === "blue" ? pickBlue(i) : pickGreen(i);
}

/* ---------------- computador ---------------- */
async function botTurn() {
  const st = S, P = S.players[1];
  const opts = shuffle(P.objs.map((o, k) => ({ o, k })).filter(x => !x.o.done));
  const score = x => (known("blue", x.o.c) !== null ? 2 : 0) + (known("green", x.o.c) !== null ? 1 : 0);
  opts.sort((a, b) => score(b) - score(a));
  const { o, k } = opts[0];
  await wait(T.botThink); if (!alive(st)) return;
  await ghostTap(o.el, true); if (!alive(st)) return;
  pickObj(1, k);
  await wait(T.botThink); if (!alive(st)) return;
  let i = known("blue", o.c); if (i === null) i = guess("blue");
  await ghostTap(S.blue[i].el, true); if (!alive(st)) return;
  await pickBlue(i);
  if (!alive(st) || S.turn !== 1 || S.phase !== "green") return;
  await wait(T.botThink); if (!alive(st)) return;
  let j = known("green", o.c); if (j === null) j = guess("green");
  await ghostTap(S.green[j].el, true); if (!alive(st)) return;
  await pickGreen(j);
}
