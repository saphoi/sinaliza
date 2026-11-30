/* =========================================================
   ARQUIVOS DO INES (ficam na pasta "midia", ao lado deste arquivo)
   Configuração de mão:  midia/mao/escola.png
   Vídeo do sinal:       midia/sinal/escola.mp4
   Use os nomes: escola, caneta, caderno, professor, mochila, computador
   (sem acento, letras minúsculas).
   Se um arquivo não existir, a carta mostra uma versão provisória.
   ========================================================= */
const PASTA_MAO = "midia/mao/";
const PASTA_SINAL = "midia/sinal/";
const EXT_MAO = ["png", "jpg", "jpeg", "gif", "webp"];   // tenta nesta ordem
const EXT_SINAL = ["mp4", "webm"];

/* ===================== TEMPOS (ms) ===================== */
const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const T = {
  flip: 320,          // carta virando
  okBeat: 350,        // pausa após o "certo" antes da carta voar
  fly: 550,           // carta voando até o objeto / trio indo ao placar
  blueHold: 1300,     // carta azul errada fica aberta (tremida + X) antes de virar
  phSign: 2600,       // duração do sinal provisório (com vídeo, vale a duração real)
  signMin: 1800,      // nenhum sinal fica aberto menos que isso
  afterSign: 450,     // pausa depois que o sinal errado termina, antes de virar
  trioHold: 600,      // trio fica no centro depois do sinal terminar
  turnIntro: 850,     // destaque de "sua vez" antes de liberar os toques
  botThink: 900,      // intervalo entre toques do computador
  ghostMove: 500,     // mão fantasma se deslocando
  idle: 6000,         // sem toque por 6 s: mão fantasma aponta
  idleFirst: 700      // na primeira jogada da primeira partida: aponta quase na hora
};

const C = ["escola","caneta","caderno","professor","mochila","computador"];

/* palavra em português embaixo de cada carta (letra bastão) */
const WORD = { escola: "ESCOLA", caneta: "CANETA", caderno: "CADERNO", professor: "PROFESSOR", mochila: "MOCHILA", computador: "COMPUTADOR" };
