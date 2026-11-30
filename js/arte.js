/* ===================== DESENHOS (SVG) ===================== */
const K = 'stroke="#1F1A24" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
const HAND_G = `<rect x="28" y="46" width="44" height="40" rx="14"/><rect x="30" y="14" width="9" height="42" rx="4.5"/><rect x="41" y="8" width="9" height="46" rx="4.5"/><rect x="52" y="10" width="9" height="44" rx="4.5"/><rect x="63" y="18" width="8" height="36" rx="4"/><rect x="15" y="42" width="10" height="30" rx="5" transform="rotate(-32 20 57)"/>`;
const HAND_ICON = `<svg viewBox="0 0 100 100"><g fill="currentColor">${HAND_G}</g></svg>`;
const SIGN_ICON = `<svg viewBox="0 0 100 100"><g fill="currentColor" transform="translate(20 24) scale(.62)">${HAND_G}</g><g class="arc" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 46Q10 22 28 12"/><path d="M20 9l8 3-2 8"/><path d="M84 46Q90 22 72 12"/><path d="M80 9l-8 3 2 8"/></g></svg>`;
const OK_SVG = `<svg viewBox="0 0 100 100"><path d="M22 52L42 72L80 30" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BAD_SVG = `<svg viewBox="0 0 100 100"><path d="M28 28L72 72M72 28L28 72" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/></svg>`;
const AV = [
  `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#F08A4B"/><circle cx="50" cy="40" r="17" fill="#FFE7D6"/><path d="M16 104Q18 64 50 64Q82 64 84 104z" fill="#FFE7D6"/></svg>`,
  `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#7C8DA6"/><line x1="50" y1="30" x2="50" y2="17" stroke="#E6ECF3" stroke-width="4"/><circle cx="50" cy="15" r="5" fill="#F2C230"/><rect x="27" y="30" width="46" height="36" rx="11" fill="#E6ECF3"/><circle cx="41" cy="48" r="5" fill="#1F1A24"/><circle cx="59" cy="48" r="5" fill="#1F1A24"/><rect x="28" y="72" width="44" height="34" rx="9" fill="#E6ECF3"/></svg>`
];
