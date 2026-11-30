# Sinaliza!

Jogo de cartas digital para aprender Libras, jogado sem nenhuma instrução escrita ou falada.

Feito para um estudante surdo de 12 anos, não fluente em Libras e não alfabetizado em português. Todo o jogo se entende só observando: uma demonstração animada mostra como jogar, e a tela só permite jogadas válidas.

## Como se joga

Cada jogador tem 3 cartas amarelas com o desenho de um objeto. No meio da mesa ficam, viradas para baixo, as cartas azuis (configuração de mão do sinal) e as verdes (vídeo do sinal em Libras). Na sua vez, você escolhe um objeto e tenta achar a carta azul que combina com ele; se acertar, tenta a verde. Acertando as duas, você forma um trio. Errou, as cartas voltam e a vez passa. Vence quem completar primeiro os 3 trios.

## Como abrir

Baixe o repositório e dê dois cliques em `index.html`. Não precisa de internet nem de instalar nada.

## Palavras

O jogo tem 14 palavras, todas em `js/palavras.js`. Cada partida sorteia 6 delas (3 para cada jogador). A demonstração usa sempre as mesmas 6.

Para acrescentar uma palavra, copie uma linha em `js/palavras.js` e troque o `id` (nome dos arquivos, sem acento), a `palavra` (o que aparece escrito na carta) e o `desenho` (SVG da carta amarela). Depois coloque a imagem e o vídeo na pasta `midia/`.

## Imagens e vídeos dos sinais

As cartas de configuração de mão e de sinal leem arquivos da pasta `midia/`, com o `id` da palavra como nome.

| Palavra | Configuração de mão | Sinal | Mídia no repositório |
| --- | --- | --- | --- |
| escola | `midia/mao/escola.jpg` | `midia/sinal/escola.mp4` | sim |
| caneta | `midia/mao/caneta.jpg` | `midia/sinal/caneta.mp4` | sim |
| caderno | `midia/mao/caderno.jpg` | `midia/sinal/caderno.mp4` | sim |
| professor | `midia/mao/professor.jpg` | `midia/sinal/professor.mp4` | sim |
| mochila | `midia/mao/mochila.jpg` | `midia/sinal/mochila.mp4` | sim |
| computador | `midia/mao/computador.jpg` | `midia/sinal/computador.mp4` | sim |
| lapis | `midia/mao/lapis.jpg` | `midia/sinal/lapis.mp4` | falta |
| livro | `midia/mao/livro.jpg` | `midia/sinal/livro.mp4` | falta |
| borracha | `midia/mao/borracha.jpg` | `midia/sinal/borracha.mp4` | falta |
| regua | `midia/mao/regua.jpg` | `midia/sinal/regua.mp4` | falta |
| tesoura | `midia/mao/tesoura.jpg` | `midia/sinal/tesoura.mp4` | falta |
| cola | `midia/mao/cola.jpg` | `midia/sinal/cola.mp4` | falta |
| mesa | `midia/mao/mesa.jpg` | `midia/sinal/mesa.mp4` | falta |
| cadeira | `midia/mao/cadeira.jpg` | `midia/sinal/cadeira.mp4` | falta |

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
│   ├── config.js           pastas de mídia, tempos e palavras por partida
│   ├── arte.js             ícones e avatares em SVG
│   ├── palavras.js         lista de palavras (id, palavra escrita e desenho)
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
