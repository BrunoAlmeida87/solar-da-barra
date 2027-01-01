# Solar da Barra

Modelo 3D do prédio e cálculo dos volumes de água, com arquivo de medidas (JSON) e relatório em PDF.

Site: https://brunoalmeida87.github.io/solar-da-barra/

| Arquivo | O que é |
|---|---|
| `index.html` | Aba Água, parte Piscinas |
| `reservatorios.html` | Aba Água, parte Cisterna e caixas d'água |
| `predio.html` | Aba Prédio em 3D: página, andares e apartamentos |
| `predio-3d.js` | Modelo do prédio, texturas e controles do 3D |
| `predio-play.js` | Térreo: play, portaria, corredor, churrasqueira, fundos e rampa da garagem |
| `predio-nucleo.js` | Por dentro: portaria, corredor, escada e halls dos andares |
| `disjuntores.html` | Aba Disjuntor geral: o que cada disjuntor faz |
| `disjuntores.js` | Dados do quadro, usados pela aba e pelo 3D |
| `predio-sol.js` | Posição do sol |
| `predio-relevo.js` | Horizonte e relevo da serra |
| `predio-praca.js` | Praça do Pomar |
| `predio-vizinhos.js` | Vizinhos, praia, mar e casario |
| `dados/piscinas.json` | Medidas das piscinas, carregadas na primeira visita de cada aparelho |

## Onde ficam as medidas

O que é digitado no site fica só no navegador de quem digitou. Para levar as medidas a outro aparelho, use "Baixar medidas (JSON)" e "Abrir arquivo salvo". Para mudar as medidas iniciais das piscinas para todos, substitua `dados/piscinas.json` pelo arquivo baixado.

## Como o volume é calculado

- **Piscina grande:** a borda do muro é uma reta (A) seguida de um quarto de elipse com o contorno medido (F). A quina do prédio é outro quarto de elipse, de C até o começo da mureta. O fundo tem duas partes planas (J e K) ligadas por uma queda de comprimento H, que começa em G.
- **Piscina pequena:** retângulo com banco em U.
- **Reservatórios:** retangular (com desconto de pilares), cilíndrico ou tronco de cone, sempre até a altura da água cheia.

## Modelo do prédio

Coordenadas em metros: `u` corre ao longo da Av. Gen. Guedes da Fontoura e `v` entra no terreno, com origem no canto da piscina grande do lado do gramado. A quina do prédio, as faixas da fachada, os pilares da frente, as varandas, o muro e a entrada foram calculados a partir das fotos da piscina e das vistas de rua de maio de 2025, com a piscina medida como régua. Telhado e caixas d'água vieram da imagem de satélite. Numeração confirmada pelas portas do hall: final 1 nos fundos e final 2 na frente, do lado da Belisário; final 3 na frente e final 4 nos fundos, do outro lado.

O térreo (`predio-play.js`) foi medido por fotogrametria em dois vídeos de 31/12/2026, com margem de 10 a 40 cm conforme o trecho. Móveis e objetos soltos ficaram de fora.

O núcleo (`predio-nucleo.js`) veio do vídeo de 01/01/2027: portaria e corredor por fotogrametria, hall do 1º andar contando as peças de mármore de 15 × 30 cm, escada contando os degraus (17 por andar). O quadro da portaria é um desenho próprio, não o original. O 2º andar repete o 1º.

São suposição: pé-direito de 2,90 m, cômodos do térreo que ficaram fechados, chegada da escada à cobertura, andares nas fachadas dos fundos e do lado da garagem, interior da garagem e lugar da cisterna.

## Sol

`predio-sol.js` usa o algoritmo da NOAA (Meeus) para lat. -23,01262, long. -43,30839, no horário de Brasília. Comparado com a biblioteca PyEphem em 288 instantes de 2025 a 2032, o erro máximo foi de 0,02° e o nascer e o pôr diferiram em até 3 segundos. O eixo da Guedes no modelo aponta para 57,2° do norte verdadeiro, medido na imagem de satélite.

As horas de sol são contadas de 5 em 5 minutos, com céu limpo, e ignoram objetos finos como postes, fios e grades. A altura dos vizinhos é estimada.

## Serra e bairro

`predio-relevo.js` guarda o horizonte e a distância das encostas vistas do prédio, tirados de dados abertos de elevação (Terrain Tiles na AWS, com SRTM/NASA). O contorno da Pedra da Gávea foi refinado com duas fotos da rua, porque o dado aberto arredonda os paredões.

`predio-vizinhos.js` desenha o quarteirão (`criaVizinhos`) com posição e coberturas baseadas na imagem de satélite, e a região até a praia e a serra (`criaRegiao`), com casario genérico. Alturas e fachadas são aproximadas.

## Praça do Pomar

`predio-praca.js` desenha a Praça Professor José Bernardino em coordenadas próprias (x leste, y norte, origem no chafariz). O traçado foi medido na imagem de satélite: meio-fio, gradil, trilha, alamedas, gramados, chafariz, os dois anéis de concreto e os dois galpões. Pavilhão, parquinho, academias e gradil seguem fotos do lugar, anteriores à reforma iniciada em agosto de 2026. A posição de cada árvore, banco e brinquedo é aproximada. `LP` e `CP` guardam os obstáculos do passeio.

## Passeio a pé

Os pisos ficam em `pisos()` e os obstáculos em `OB`, `CIR` e `LIN`, anotados enquanto o modelo é montado. Os portões da rua abrem sozinhos durante o passeio. As portas de dentro ficam na lista `PT` (ângulo fechado, ângulo aberto e obstáculo) e abrem com um toque, pelo botão que aparece perto delas ou com a tecla F.

## Disjuntores

`disjuntores.js` traz o texto da lista colada na tampa do quadro (08/10/2021) e a corrente lida em cada peça no vídeo de 01/01/2027. Para corrigir um disjuntor, mude a linha dele: a aba e o 3D leem o mesmo arquivo. A frente do quadro (`fotos/quadro-tex.jpg`) junta 22 quadros do vídeo retificados a 4000 px por metro, com as alavancas separadas numa tira embaixo para poderem se mexer. A parede (`armario-tex.jpg`) é um mosaico e a lista (`lista-tex.jpg`) é a folha de verdade. As três só são baixadas ao entrar no passeio ou abrir o armário. No modelo, desligar o 4 apaga a escada e as lixeiras, o 11 apaga a portaria e os dois gerais apagam tudo. Links diretos: `predio.html#quadro`, `predio.html#dj-11` e `predio.html#ir-piscina`.

## Desenho

Todas as texturas são desenhadas no próprio código. O desenho só é refeito quando algo se mexe, e a resolução baixa sozinha durante o movimento em aparelhos lentos. `predio.html?q=baixa` força a qualidade mínima.

As páginas não têm etapa de compilação: basta editar o HTML e enviar para a branch `main`.

## Desempenho

- Tudo por dentro do prédio usa um só programa de vídeo (`MI` em `predio-nucleo.js`); zona, brilho e luz própria são números. Antes, entrar na portaria compilava 52 programas de uma vez. O total caiu de 116 para 39, e os que faltam são adiantados aos poucos, com a página parada.
- De dentro, só é desenhado o que dá para ver de lá. O espelho desenha só a portaria e o térreo.
- A nitidez cai enquanto a imagem se mexe, se o aparelho não acompanha, e volta quando para.
- O Modo leve (botão na página, guardado no navegador) liga sozinho quando o navegador está sem aceleração de vídeo.
