# Dobra de obras — medidas para o Figma

Tudo medido na tela, não no CSS. Frame de referência: **1440 de largura**
(a área útil dá 1425, porque 15px vão para a barra de rolagem — se você
desenhar em 1440 cheio, some 15 antes de dividir).

## Cores

| token | hex | onde |
|---|---|---|
| `--surface` | `#FAFAFA` | fundo da dobra de obras |
| `--bg` | `#F3F2EE` | fundo da dobra seguinte ("Como funciona") |
| `--ink` | `#191C19` | texto escuro |
| `--dark` | `#141714` | mini-sessão preta |
| `--green` | `#1BA94C` | card de orçamento |

O fundo da dobra é **mais claro** que o da seguinte. É de propósito: a página
alterna os dois tons seção a seção.

## Grade

- 12 colunas, folga de **12px** entre quadros
- **12px** de respiro nas laterais da tela (a grade não encosta na borda)
- canto dos quadros: **20px** em todos
- sem sombra, sem borda

### Quadros em 1440 (largura × altura)

| quadro | conteúdo | medida |
|---|---|---|
| b1 | Plateau d'Or — fachada | 812 × 374 |
| b2 | Portal do Sol — piscina | 577 × 374 |
| b3 | Acasa da Plástica — lounge | 459 × 288 |
| b4 | Acasa da Plástica — recepção | 459 × 288 |
| b5 | Portal do Sol — varanda | 459 × 288 |
| b6 | Plateau d'Or — estrutura | 695 × 300 |
| b7 | card verde de orçamento | 695 × 300 |

Linha 1: b1 + b2. Linha 2: b3 + b4 + b5. Linha 3: b6 + b7.

### Como as medidas nascem

As alturas são as três faixas: `26vw`, `20vw`, `21vw`, travadas entre
230–390, 190–290 e 200–300. As larguras saem das colunas: b1 ocupa 7 de 12,
b2 ocupa 5, os três do meio ocupam 4 cada, e os dois de baixo 6 cada.

**A regra que importa:** nenhum quadro pode ficar mais alto que largo. Todas
as fotos do acervo são paisagem — em quadro em pé elas são cortadas dos dois
lados e a obra aparece espremida.

## Texto sobre a foto

Sem caixa, sem painel. O texto fica direto sobre a foto, no canto inferior
esquerdo, com **20px** de recuo lateral e **18px** do pé.

| elemento | tamanho | cor |
|---|---|---|
| nome da obra (b1) | 22,7px | branco |
| nome da obra (demais) | 18,2px | branco |
| descrição (b1) | 14,4px | branco a 76% |
| descrição (demais) | 13,4px | branco a 76% |

Fonte: **Karasuma Gothic**, peso 500 nos nomes.
Entrelinha da descrição: 1,4.

A leitura é garantida por um véu que desce no pé da foto:
preto `#080C08` a 72% na base → 34% em 18% da altura → 0% em 44%.
Ele escurece só a barra de baixo, não a obra.

## Etiqueta de categoria

Canto superior esquerdo, **14px** do topo e **16px** da esquerda.
Pílula de `#0A0E0A` a 46% com desfoque de 10px atrás, texto branco a 92%,
11,5px, padding 5px × 12px.

Era verde sólido — em sete quadros, viraram sete pontos disputando atenção.

## O encaixe entre as dobras

Substituído pelo desenho do Figma (`bg dobra 02.svg`): a dobra de baixo é um
painel de cantos arredondados com um entalhe côncavo no topo, e a seta verde
dentro dele.

- raio dos cantos do painel: **22px** (45 no arquivo de 2560)
- entalhe: **96 × 31**, largura fixa, centralizado
- seta: `#1BA94C`, dentro do mesmo desenho
- dentro do entalhe aparece o `#FAFAFA` da dobra de obras

## Celular (414px)

Coluna única, um quadro embaixo do outro, cada um com **215px** de altura
(`52vw`, travado entre 200 e 290). Mesmas folgas de 12px.

Hoje são sete quadros empilhados, o que dá cerca de 1600px de rolagem nessa
dobra. Se quiser encurtar, o caminho é pôr os três quadros do meio em duas
colunas.
