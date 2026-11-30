/* =========================================================
   PALAVRAS DO JOGO
   Cada partida sorteia PALAVRAS_POR_PARTIDA destas (veja config.js).

   Para acrescentar uma palavra, copie uma linha e troque:
     id      nome dos arquivos de mídia, sem acento e em minúsculas
             (midia/mao/<id>.jpg e midia/sinal/<id>.mp4)
     palavra o que aparece escrito embaixo da carta (letra bastão)
     desenho o desenho da carta amarela (SVG, quadro de 100 x 100)
   Se a imagem ou o vídeo ainda não existirem, as cartas azul e verde
   aparecem numa versão provisória e o jogo funciona do mesmo jeito.
   ========================================================= */
const PALAVRAS = [
  { id: "escola", palavra: "ESCOLA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><line x1="50" y1="8" x2="50" y2="28"/><path d="M50 9h17l-5 5 5 5H50z" fill="#E5484D"/><path d="M13 47L50 26l37 21z" fill="#C8553D"/><rect x="20" y="47" width="60" height="39" fill="#F4A259"/><rect x="43" y="64" width="14" height="22" fill="#7A4E2D"/><rect x="26" y="54" width="11" height="11" fill="#9ED8F5"/><rect x="63" y="54" width="11" height="11" fill="#9ED8F5"/><circle cx="50" cy="39" r="4" fill="#fff"/><line x1="9" y1="86" x2="91" y2="86"/></g></svg>` },
  { id: "caneta", palavra: "CANETA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K} transform="rotate(-38 50 50)"><rect x="43" y="22" width="14" height="50" rx="3" fill="#3A3F8F"/><rect x="42" y="12" width="16" height="22" rx="3" fill="#E5484D"/><path d="M58 16v18" stroke-width="3"/><path d="M43 72h14l-7 16z" fill="#F1E3C8"/><path d="M48 83h4l-2 5z" fill="#1F1A24"/></g></svg>` },
  { id: "caderno", palavra: "CADERNO",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><rect x="26" y="12" width="54" height="76" rx="5" fill="#E5484D"/><rect x="42" y="28" width="28" height="13" rx="2" fill="#fff"/><g fill="#fff"><circle cx="26" cy="22" r="4"/><circle cx="26" cy="34" r="4"/><circle cx="26" cy="46" r="4"/><circle cx="26" cy="58" r="4"/><circle cx="26" cy="70" r="4"/><circle cx="26" cy="80" r="4"/></g></g></svg>` },
  { id: "professor", palavra: "PROFESSOR",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><rect x="8" y="10" width="84" height="46" rx="3" fill="#2F3E46"/><path d="M18 24h22M18 34h30M62 22l7 11 7-11" stroke="#fff" stroke-width="3"/><path d="M27 97Q29 72 50 72Q71 72 73 97z" fill="#6B4FA0"/><circle cx="50" cy="56" r="13" fill="#E9B48A"/><path d="M37 52Q40 41 50 42Q60 41 63 52" fill="#4A3426"/><circle cx="45" cy="57" r="4" fill="none"/><circle cx="55" cy="57" r="4" fill="none"/><line x1="49" y1="57" x2="51" y2="57"/><line x1="70" y1="84" x2="86" y2="48" stroke="#7A4E2D" stroke-width="4"/></g></svg>` },
  { id: "mochila", palavra: "MOCHILA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><path d="M40 22Q50 8 60 22" fill="none"/><rect x="24" y="22" width="52" height="68" rx="14" fill="#8E5CD9"/><path d="M24 42Q50 54 76 42V36Q76 22 62 22H38Q24 22 24 36z" fill="#6E3FBF"/><rect x="34" y="60" width="32" height="22" rx="6" fill="#B08AE8"/><rect x="46" y="44" width="8" height="10" rx="2" fill="#F2C230"/></g></svg>` },
  { id: "computador", palavra: "COMPUTADOR",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><rect x="12" y="12" width="76" height="50" rx="5" fill="#4A4F5C"/><rect x="19" y="19" width="62" height="36" fill="#9ED8F5"/><path d="M44 62l-3 12h18l-3-12" fill="#4A4F5C"/><rect x="16" y="78" width="68" height="12" rx="3" fill="#D9DCE3"/><path d="M24 84h4M34 84h4M44 84h12M62 84h4M72 84h4" stroke-width="3"/></g></svg>` },

  /* --- palavras novas (ainda sem imagem e vídeo do INES) --- */
  { id: "lapis", palavra: "LÁPIS",
    desenho: `<svg viewBox="0 0 100 100"><g ${K} transform="rotate(-38 50 50)"><rect x="43" y="10" width="14" height="12" rx="3" fill="#F49AB0"/><rect x="43" y="20" width="14" height="7" fill="#C9CED6"/><rect x="43" y="27" width="14" height="45" fill="#F2C230"/><path d="M50 30v40" stroke-width="2.5"/><path d="M43 72h14l-7 17z" fill="#F1D3A1"/><path d="M48 84.5h4l-2 4.5z" fill="#1F1A24"/></g></svg>` },
  { id: "livro", palavra: "LIVRO",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><path d="M8 26V86Q30 82 50 90Q70 82 92 86V26z" fill="#2F74D0"/><path d="M50 28Q34 18 14 22V80Q34 76 50 84z" fill="#fff"/><path d="M50 28Q66 18 86 22V80Q66 76 50 84z" fill="#fff"/><path d="M22 36Q32 33 42 37M22 46Q32 43 42 47M22 56Q32 53 42 57M22 66Q32 63 42 67M58 37Q68 33 78 36M58 47Q68 43 78 46M58 57Q68 53 78 56M58 67Q68 63 78 66" stroke-width="2.5"/></g></svg>` },
  { id: "borracha", palavra: "BORRACHA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K} transform="rotate(-20 50 50)"><path d="M16 40a5 5 0 0 1 5-5h29v32H21a5 5 0 0 1-5-5z" fill="#F49AB0"/><path d="M50 35h29a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H50z" fill="#2F74D0"/></g><g fill="#F49AB0" stroke="#1F1A24" stroke-width="2"><circle cx="20" cy="82" r="3"/><circle cx="30" cy="86" r="2.5"/><circle cx="14" cy="90" r="2"/></g></svg>` },
  { id: "regua", palavra: "RÉGUA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K} transform="rotate(-30 50 50)"><rect x="4" y="37" width="92" height="26" rx="3" fill="#8FD19E"/><path d="M12 37v12M20 37v7M28 37v12M36 37v7M44 37v12M52 37v7M60 37v12M68 37v7M76 37v12M84 37v7" stroke-width="2.5"/></g></svg>` },
  { id: "tesoura", palavra: "TESOURA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><path d="M45 62L70 8L56 58z" fill="#D9DCE3"/><path d="M55 62L30 8L44 58z" fill="#D9DCE3"/><path d="M40 66L50 52L60 66z" fill="#E5484D"/><circle cx="34" cy="76" r="14" fill="#E5484D"/><circle cx="34" cy="76" r="6" fill="#fff"/><circle cx="66" cy="76" r="14" fill="#E5484D"/><circle cx="66" cy="76" r="6" fill="#fff"/><circle cx="50" cy="52" r="3" fill="#1F1A24"/></g></svg>` },
  { id: "cola", palavra: "COLA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><path d="M46 6h8l2 8h-12z" fill="#F08A4B"/><path d="M42 14h16l4 14H38z" fill="#F08A4B"/><rect x="28" y="28" width="44" height="62" rx="10" fill="#fff"/><rect x="28" y="46" width="44" height="26" fill="#2F74D0"/><path d="M40 59h20" stroke="#fff" stroke-width="4"/></g></svg>` },
  { id: "mesa", palavra: "MESA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><rect x="18" y="48" width="8" height="40" fill="#7A4E2D"/><rect x="74" y="48" width="8" height="40" fill="#7A4E2D"/><rect x="26" y="56" width="48" height="6" fill="#7A4E2D"/><rect x="8" y="36" width="84" height="14" rx="3" fill="#C8853D"/></g></svg>` },
  { id: "cadeira", palavra: "CADEIRA",
    desenho: `<svg viewBox="0 0 100 100"><g ${K}><path d="M30 62L26 92M70 62L74 92M34 62L36 86M66 62L64 86" stroke="#4A4F5C" stroke-width="6"/><rect x="32" y="40" width="6" height="14" fill="#4A4F5C"/><rect x="62" y="40" width="6" height="14" fill="#4A4F5C"/><rect x="26" y="8" width="48" height="34" rx="7" fill="#2F74D0"/><rect x="20" y="52" width="60" height="11" rx="4" fill="#2F74D0"/></g></svg>` }
];

/* atalhos usados pelo resto do código */
const C = PALAVRAS.map(p => p.id);
const WORD = Object.fromEntries(PALAVRAS.map(p => [p.id, p.palavra]));
const OBJ = Object.fromEntries(PALAVRAS.map(p => [p.id, p.desenho]));
