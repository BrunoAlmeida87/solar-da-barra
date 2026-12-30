# Solar da Barra

Modelo 3D do prédio e cálculo dos volumes de água, com arquivo de medidas (JSON) e relatório em PDF.

Site: https://brunoalmeida87.github.io/solar-da-barra/

| Arquivo | O que é |
|---|---|
| `index.html` | Aba Água, parte Piscinas |
| `reservatorios.html` | Aba Água, parte Cisterna e caixas d'água |
| `predio.html` | Aba Prédio em 3D |
| `dados/piscinas.json` | Medidas das piscinas, carregadas na primeira visita de cada aparelho |

## Onde ficam as medidas

O que é digitado no site fica só no navegador de quem digitou. Para levar as medidas a outro aparelho, use "Baixar medidas (JSON)" e "Abrir arquivo salvo". Para mudar as medidas iniciais das piscinas para todos, substitua `dados/piscinas.json` pelo arquivo baixado.

## Como o volume é calculado

- **Piscina grande:** a borda do muro é uma reta (A) seguida de um quarto de elipse com o contorno medido (F). A quina do prédio é outro quarto de elipse, de C até o começo da mureta. O fundo tem duas partes planas (J e K) ligadas por uma queda de comprimento H, que começa em G.
- **Piscina pequena:** retângulo com banco em U.
- **Reservatórios:** retangular (com desconto de pilares), cilíndrico ou tronco de cone, sempre até a altura da água cheia.

## Modelo do prédio

Coordenadas em metros: `u` corre ao longo da Av. Gen. Guedes da Fontoura e `v` entra no terreno, com origem no canto da piscina grande do lado do gramado. A quina do prédio saiu das fotos da piscina; a projeção (cerca de 17 × 30 m), o telhado e as caixas d'água, da imagem de satélite; as fachadas das ruas, do que se vê da rua em maio de 2025. São suposição: pé-direito de 2,90 m, fachadas dos fundos e do vizinho, numeração e posição dos apartamentos, garagem e lugar da cisterna.

As páginas não têm etapa de compilação: basta editar o HTML e enviar para a branch `main`.
