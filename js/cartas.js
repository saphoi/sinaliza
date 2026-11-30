/* ===================== CARTAS =====================
   montagem, mídia (imagem/vídeo) e efeitos visuais */

/* se a imagem não abrir, tenta a próxima extensão; sem nenhuma, usa a provisória */
function tryNextImg(img) {
  const rest = (img.dataset.rest || "").split(",").filter(Boolean);
  if (rest.length) { img.dataset.rest = rest.slice(1).join(","); img.src = PASTA_MAO + img.dataset.c + "." + rest[0]; return; }
  const m = img.parentElement; m.className = "media ph ph-hand"; m.innerHTML = HAND_ICON;
}
/* se o vídeo não abrir, usa a carta provisória */
function videoFailed(src) {
  const v = src.closest("video"); if (!v || !v.parentElement) return;
  const m = v.parentElement; m.className = "media ph ph-sign"; m.innerHTML = SIGN_ICON;
}

/* ---------------- montagem das cartas ---------------- */
function frontHTML(type, c) {
  const w = `<span class="word" style="--len:${WORD[c].length}">${WORD[c]}</span>`;
  if (type === "obj") return `<span class="media"><span class="illus">${OBJ[c]}</span></span>${w}`;
  if (type === "blue") return `<span class="media"><img src="${PASTA_MAO}${c}.${EXT_MAO[0]}" data-c="${c}" data-rest="${EXT_MAO.slice(1).join(",")}" alt="" onerror="tryNextImg(this)"></span>` + w;
  const srcs = EXT_SINAL.map((e, i) => `<source src="${PASTA_SINAL}${c}.${e}" type="video/${e}"${i === EXT_SINAL.length - 1 ? ' onerror="videoFailed(this)"' : ""}>`).join("");
  return `<span class="media"><video muted playsinline preload="auto">${srcs}</video></span>` + w + `<span class="prog"><i></i></span>`;
}
function staticFront(type, c) {
  const f = document.createElement("span");
  f.className = "face front static t-" + type;
  f.style.setProperty("--dur", T.phSign + "ms");
  f.innerHTML = frontHTML(type, c);
  return f;
}
function makeCard(type, c) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "card t-" + type;
  b.innerHTML = `<span class="inner"><span class="face back">${type === "green" ? SIGN_ICON : HAND_ICON}</span><span class="face front"></span></span>`;
  setFront(b, type, c);
  return b;
}
function setFront(b, type, c) {
  b.dataset.c = c;
  const f = b.querySelector(".front");
  f.style.setProperty("--dur", T.phSign + "ms");
  f.innerHTML = frontHTML(type, c);
  b.setAttribute("aria-label", type === "obj" ? "Objeto" : type === "blue" ? "Configuração de mão" : "Sinal");
}

/* ---------------- tocar o sinal uma vez inteira ---------------- */
function playSign(front) {
  return new Promise(res => {
    let done = false;
    const start = performance.now();
    const finish = () => { if (done) return; done = true; res(); };
    const v = front.querySelector("video"), bar = front.querySelector(".prog i");
    if (v) {
      v.loop = false; v.currentTime = 0; v.play().catch(() => {});
      const tick = () => { if (done) return; if (v.duration) bar.style.width = (v.currentTime / v.duration * 100) + "%"; requestAnimationFrame(tick); };
      tick();
      v.onended = () => {
        bar.style.width = "100%";
        setTimeout(() => { v.loop = true; v.play().catch(() => {}); finish(); }, Math.max(0, T.signMin - (performance.now() - start)));
      };
      setTimeout(finish, 9000);
    } else {
      front.classList.remove("playing"); void front.offsetWidth; front.classList.add("playing");
      setTimeout(finish, T.phSign);
    }
  });
}
function stopSign(front) {
  const v = front.querySelector("video"); if (v) { v.pause(); v.loop = false; }
  front.classList.remove("playing");
  const bar = front.querySelector(".prog i"); if (bar) bar.style.width = "";
}

/* ---------------- efeitos ---------------- */
function mark(el, kind) { const m = document.createElement("span"); m.className = "mark " + kind; m.innerHTML = kind === "ok" ? OK_SVG : BAD_SVG; el.appendChild(m); }
function clearMarks() { document.querySelectorAll(".mark").forEach(m => m.remove()); }
function shake(el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }

async function flyTo(src, rect) {
  const a = src.getBoundingClientRect();
  const cl = src.cloneNode(true);
  cl.classList.add("flyer"); cl.classList.remove("can", "sel", "shake");
  cl.querySelectorAll(".mark").forEach(m => m.remove());
  Object.assign(cl.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
  cl.style.setProperty("--cw", a.width + "px");
  document.body.appendChild(cl);
  cl.getBoundingClientRect();
  cl.style.transform = `translate(${rect.left - a.left}px,${rect.top - a.top}px) scale(${rect.width / a.width},${rect.height / a.height})`;
  await wait(T.fly);
  cl.remove();
}
