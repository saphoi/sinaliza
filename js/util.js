/* ===================== UTILITÁRIOS ===================== */
const $ = s => document.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, RM ? Math.min(ms, Math.max(150, ms * .5)) : ms));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vibrate = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
