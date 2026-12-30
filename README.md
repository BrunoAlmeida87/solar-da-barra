# Solar da Barra

Modelo 3D do prédio e cálculo dos volumes de água, com arquivo de medidas (JSON) e relatório em PDF.

Site: https://brunoalmeida87.github.io/solar-da-barra/

| Arquivo | O que é |
|---|---|
| `index.html` | Aba Água, parte Piscinas |
| `reservatorios.html` | Aba Água, parte Cisterna e caixas d'água |
| `predio.html` | Aba Prédio em 3D: página, andares e apartamentos |
| `predio-3d.js` | Modelo do prédio, texturas e controles do 3D |
| `dados/piscinas.json` | Medidas das piscinas, carregadas na primeira visita de cada aparelho |

## Onde ficam as medidas

O que é digitado no site fica só no navegador de quem digitou. Para levar as medidas a outro aparelho, use "Baixar medidas (JSON)" e "Abrir arquivo salvo". Para mudar as medidas iniciais das piscinas para todos, substitua `dados/piscinas.json` pelo arquivo baixado.

## Como o volume é calculado

- **Piscina grande:** a borda do muro é uma reta (A) seguida de um quarto de elipse com o contorno medido (F). A quina do prédio é outro quarto de elipse, de C até o começo da mureta. O fundo tem duas partes planas (J e K) ligadas por uma queda de comprimento H, que começa em G.
- **Piscina pequena:** retângulo com banco em U.
- **Reservatórios:** retangular (com desconto de pilares), cilíndrico ou tronco de cone, sempre até a altura da água cheia.

## Modelo do prédio

Coordenadas em metros: `u` corre ao longo da Av. Gen. Guedes da Fontoura e `v` entra no terreno, com origem no canto da piscina grande do lado do gramado. A quina do prédio, as faixas da fachada, os pilares da frente, as varandas, o muro e a entrada foram calculados a partir das fotos da piscina e das vistas de rua de maio de 2025, com a piscina medida como régua. Telhado e caixas d'água vieram da imagem de satélite. Numeração e posição dos apartamentos: confirmadas.

São suposição: pé-direito de 2,90 m, número de degraus da entrada (7), fachada dos fundos, pilares internos, portaria, garagem e lugar da cisterna.

Todas as texturas são desenhadas no próprio código. O desenho só é refeito quando algo se mexe, e a resolução baixa sozinha durante o movimento em aparelhos lentos. `predio.html?q=baixa` força a qualidade mínima.

As páginas não têm etapa de compilação: basta editar o HTML e enviar para a branch `main`.
