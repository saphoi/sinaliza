# Sinaliza!

Jogo de cartas digital para aprender Libras, jogado sem nenhuma instrução escrita ou falada.

Feito para um estudante surdo de 12 anos, não fluente em Libras e não alfabetizado em português. Todo o jogo se entende só observando: uma demonstração animada mostra como jogar, e a tela só permite jogadas válidas.

## Como se joga

Cada jogador tem 3 cartas amarelas com o desenho de um objeto. No meio da mesa ficam, viradas para baixo, as cartas azuis (configuração de mão do sinal) e as verdes (vídeo do sinal em Libras). Na sua vez, você escolhe um objeto e tenta achar a carta azul que combina com ele; se acertar, tenta a verde. Acertando as duas, você forma um trio. Errou, as cartas voltam e a vez passa. Vence quem completar primeiro os 3 trios.

## Como abrir

Baixe o repositório e dê dois cliques em `index.html`. Não precisa de internet nem de instalar nada.

## Imagens e vídeos dos sinais

As cartas de configuração de mão e de sinal leem arquivos da pasta `midia/`.

| Conceito | Configuração de mão | Sinal |
| --- | --- | --- |
| escola | `midia/mao/escola.png` | `midia/sinal/escola.mp4` |
| caneta | `midia/mao/caneta.png` | `midia/sinal/caneta.mp4` |
| caderno | `midia/mao/caderno.png` | `midia/sinal/caderno.mp4` |
| professor | `midia/mao/professor.png` | `midia/sinal/professor.mp4` |
| mochila | `midia/mao/mochila.png` | `midia/sinal/mochila.mp4` |
| computador | `midia/mao/computador.png` | `midia/sinal/computador.mp4` |

Imagens podem ser `.png`, `.jpg`, `.jpeg`, `.gif` ou `.webp`; vídeos, `.mp4` ou `.webm`. Se um arquivo faltar, a carta aparece numa versão provisória e o jogo continua funcionando.

## Estrutura

```
sinaliza/
├── index.html              estrutura das telas (só HTML)
├── css/
│   ├── base.css            cores, tema claro/escuro, reset e telas
│   ├── inicio.css          tela inicial
│   ├── mesa.css            mesa, mão fantasma, demonstração e trio
│   ├── cartas.css          cartas e suas animações
│   ├── vitoria.css         tela de vitória
│   └── movimento-reduzido.css  menos animação para quem pede (carregar por último)
├── js/                     scripts comuns, carregados nesta ordem:
│   ├── config.js           pastas de mídia, tempos e conceitos
│   ├── arte.js             desenhos em SVG
│   ├── util.js             utilitários ($, wait, shuffle…)
│   ├── cartas.js           montagem das cartas, vídeo do sinal e efeitos
│   ├── jogo.js             estado, regras, jogadas e computador
│   ├── fantasma.js         mão fantasma
│   └── telas.js            demonstração, telas, vitória e início
└── midia/
    ├── mao/        imagens das configurações de mão
    └── sinal/      vídeos dos sinais
```

## Créditos

- Inspirado no jogo de cartas **Trio**, de Kaya Miyano (Cocktail Games; edição brasileira PaperGames). Este projeto é uma adaptação educacional independente, sem vínculo com os autores ou editoras.
- Imagens e vídeos dos sinais: [Dicionário da Língua Brasileira de Sinais](https://dicionario.ines.gov.br), Instituto Nacional de Educação de Surdos (INES).
