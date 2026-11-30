/* ---------------- demonstração ---------------- */
async function runDemo() {
  show("s-game"); $("#s-game").classList.add("demo");
  newState(true);
  const st = S;
  await wait(900); if (!alive(st)) return;
  // 1) Um trio certo, jogado pela mão fantasma no lado de Malik
  S.turn = 0; setActive(0); S.phase = "obj"; updateCan();
  await wait(T.turnIntro); if (!alive(st)) return;
  await ghostTap(S.players[0].objs[0].el); if (!alive(st)) return;
  pickObj(0, 0); await wait(600); if (!alive(st)) return;
  await ghostTap(S.blue[1].el); if (!alive(st)) return;
  await pickBlue(1); if (!alive(st)) return;
  await wait(500); await ghostTap(S.green[2].el); if (!alive(st)) return;
  await pickGreen(2); if (!alive(st)) return;          // trio → vez passa
  // 2) Um erro no lado do computador
  await ghostTap(S.players[1].objs[1].el, true); if (!alive(st)) return;
  pickObj(1, 1); await wait(600); if (!alive(st)) return;
  await ghostTap(S.blue[3].el, true); if (!alive(st)) return;
  await pickBlue(3); if (!alive(st)) return;            // erro → cartas voltam
  await wait(700); if (!alive(st)) return;
  endDemo();
}
function endDemo() { hideGhost(); $("#overlay").classList.remove("show"); startGame(); }

/* ---------------- telas ---------------- */
function show(id) { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id)); if (id === "s-game") sizeIt(); }
function startGame() {
  clearIdle(); hideGhost(); $("#overlay").classList.remove("show");
  show("s-game"); $("#s-game").classList.remove("demo");
  newState(false);
  S.turn = firstGame ? 0 : (Math.random() < .5 ? 0 : 1);
  startTurn(S);
}
function win(p) {
  clearIdle(); hideGhost(); firstGame = false; $("#overlay").classList.remove("show");
  $("#wav").innerHTML = AV[p];
  const wt = $("#wtrios"); wt.innerHTML = "";
  S.players[p].objs.forEach(o => { const d = document.createElement("div"); d.className = "wt"; const f = staticFront("obj", o.c); f.classList.remove("static"); d.appendChild(f); wt.appendChild(d); });
  const cf = $("#confetti"); cf.innerHTML = "";
  if (p === 0) {
    const cols = ["#F2C230", "#2F74D0", "#1F9D62", "#F08A4B", "#FFFFFF"];
    for (let n = 0; n < 80; n++) {
      const i = document.createElement("i");
      i.style.left = Math.random() * 100 + "%";
      i.style.background = cols[n % cols.length];
      i.style.animationDuration = (2.4 + Math.random() * 2.2) + "s";
      i.style.animationDelay = (Math.random() * 1.4) + "s";
      cf.appendChild(i);
    }
  }
  S = null;
  show("s-win");
}
$("#play").addEventListener("click", () => { if (!demoSeen) { demoSeen = true; runDemo(); } else startGame(); });
$("#skip").addEventListener("click", endDemo);
$("#again").addEventListener("click", startGame);
$("#home").addEventListener("click", () => show("s-home"));

/* logotipo da tela inicial */
(() => {
  const logo = $("#logo");
  const a = makeCard("obj", "escola");
  const b = makeCard("blue", "escola");
  const c = makeCard("green", "escola");
  [a, b, c].forEach(x => { x.tabIndex = -1; x.style.pointerEvents = "none"; logo.appendChild(x); });
})();

/* ---------------- tamanho das cartas ---------------- */
function sizeIt() {
  const g = $("#s-game"); if (!g.classList.contains("on")) return;
  const W = g.clientWidth, H = g.clientHeight, portrait = W / H < 0.95;
  g.classList.toggle("portrait", portrait);
  const cw = portrait ? Math.min((W - 24) / 6.9, (H - 24) / 7.4) : Math.min((W - 40) / 9.2, (H - 48) / 7.3);
  g.style.setProperty("--cw", Math.max(34, Math.floor(cw)) + "px");
}
addEventListener("resize", sizeIt);
