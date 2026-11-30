/* ---------------- mão fantasma ---------------- */
const ghost = $("#ghost");
function ghostAt(el) { const r = el.getBoundingClientRect(); ghost.style.left = (r.left + r.width / 2) + "px"; ghost.style.top = (r.top + r.height * .55) + "px"; }
async function ghostTap(el, bot) {
  ghost.classList.toggle("bot", !!bot);
  if (!ghost.classList.contains("show")) { ghost.style.transition = "none"; ghostAt(el); ghost.getBoundingClientRect(); ghost.style.transition = ""; }
  ghost.classList.add("show"); ghostAt(el);
  await wait(T.ghostMove);
  ghost.classList.add("tap"); await wait(220); ghost.classList.remove("tap");
}
function hideGhost() { ghost.classList.remove("show", "tap"); }
async function ghostPoint(el) {
  const st = S;
  ghost.classList.remove("bot");
  ghost.style.transition = "none"; ghostAt(el); ghost.getBoundingClientRect(); ghost.style.transition = "";
  ghost.classList.add("show");
  for (let n = 0; n < 2; n++) { await wait(380); if (!alive(st) || !ghost.classList.contains("show")) return; ghost.classList.add("tap"); await wait(220); ghost.classList.remove("tap"); }
  await wait(900);
  if (alive(st) && !S.rig) hideGhost();
}
function clearIdle() { clearTimeout(idleTimer); }
function armIdle() {
  clearIdle();
  if (!S || S.demo || S.turn !== 0) return;
  idleTimer = setTimeout(async () => {
    if (!S || S.busy || S.turn !== 0 || S.demo) return;
    let target = null;
    if (S.phase === "obj") target = S.players[0].objs.find(o => !o.done)?.el;
    else { const row = S[S.phase] || []; const c = row.filter(x => !x.up && !x.gone); target = c[Math.floor(c.length / 2)]?.el; }
    if (target) await ghostPoint(target);
    armIdle();
  }, S.rig ? T.idleFirst : T.idle);
}
