# Solar da Barra

Cálculo dos volumes de água do prédio, com desenho 3D, arquivo de medidas (JSON) e relatório em PDF.

Site: https://brunoalmeida87.github.io/solar-da-barra/

| Arquivo | O que é |
|---|---|
| `index.html` | Aba Piscinas |
| `reservatorios.html` | Aba Cisterna e caixas d'água |
| `dados/piscinas.json` | Medidas das piscinas, carregadas na primeira visita de cada aparelho |

## Onde ficam as medidas

O que é digitado no site fica só no navegador de quem digitou. Para levar as medidas a outro aparelho, use "Baixar medidas (JSON)" e "Abrir arquivo salvo". Para mudar as medidas iniciais das piscinas para todos, substitua `dados/piscinas.json` pelo arquivo baixado.

## Como o volume é calculado

- **Piscina grande:** a borda do muro é uma reta (A) seguida de um quarto de elipse com o contorno medido (F). A quina do prédio é outro quarto de elipse, de C até o começo da mureta. O fundo tem duas partes planas (J e K) ligadas por uma queda de comprimento H, que começa em G.
- **Piscina pequena:** retângulo com banco em U.
- **Reservatórios:** retangular (com desconto de pilares), cilíndrico ou tronco de cone, sempre até a altura da água cheia.

As páginas não têm etapa de compilação: basta editar o HTML e enviar para a branch `main`.
