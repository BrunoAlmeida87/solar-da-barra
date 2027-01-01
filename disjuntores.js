/* Quadro de disjuntores do armário da portaria, lido no vídeo de 01/01/2027.
   txt: o que está escrito na lista colada na tampa (08/10/2021); null = linha em branco na lista.
   fila e pos: lugar no quadro, em módulos de 18 mm; larg: quantos módulos ocupa; ir: lugar do passeio no 3D. */
const QUADRO = { lista: '08/10/2021', itens: [
  ['1', 'Fotocélula Play (fundos)', 'C20', 0, 0, 1, 'fundos'], ['2', 'Fotocélula Play (frente-portão)', 'C20', 0, 1, 1, 'pilotis'], ['3', 'Tomadas internas (portaria)', 'C20', 0, 2, 1, 'saguao'], ['4', 'Iluminação escadas e lixeiras', 'C20', 0, 3, 1, 'escada'],
  ['5', null, 'C20', 0, 4, 1], ['6', 'Tomadas Luz de emergência', 'C20', 0, 5, 1, 'escada'], ['7', null, 'C20', 0, 6, 1], ['8', null, 'C20', 0, 7, 1],
  ['9', 'Tomadas play (frente)', 'C20', 0, 8, 1, 'pilotis'], ['10', 'Tomadas play (lateral e fundos)', 'C20', 0, 9, 1, 'fundos'], ['11', 'Iluminação portaria social', 'C20', 0, 10, 1, 'saguao'], ['12', 'Tomadas salão de festa', 'C20', 0, 11, 1],
  ['13', null, null, 1, 0, 1], ['14', null, null, 1, 1, 1],
  ['15', 'Casa porteiro', 'C32', 1, 2, 1, 'fundos'], ['16', 'Iluminação 220 V', 'C32', 1, 3, 1], ['17', 'Iluminação 220 V', 'C32', 1, 4, 1], ['18', 'Tomadas gourmet', 'C25', 1, 5, 1, 'churrasqueira'],
  ['19', 'Bomba piscina', '', 1, 6, 2, 'piscina'], ['20', 'Lixeira, sensores dentro e fora porta de ferro garagem', 'C20', 1, 8, 1, 'garagem'], ['21', null, 'C20', 1, 9, 1], ['22', null, 'C20', 1, 10, 1], ['23', null, 'C16', 1, 11, 1],
  ['Timer', 'Programador horário digital', '', 2, 0, 1.45], ['Geral', 'Disjuntor geral', 'C63', 2, 1.45, 3], ['A', 'Geral', '63 A', 2, 5.6, 4.1]
].map(([n, txt, c, fila, pos, larg, ir]) => ({ n, txt, c, fila, pos, larg, ir, vazio: c === null })) };
{ const q = n => QUADRO.itens.find(i => i.n === n), obs = {
    13: 'Posição sem disjuntor. Dá para ver os fios azuis atrás.', 14: 'Posição sem disjuntor. Dá para ver os fios azuis atrás.',
    16: 'Escrito à mão na lista. Uma chave junta o 16 e o 17 como iluminação 220 V.', 17: 'Escrito à mão na lista. Uma chave junta o 16 e o 17 como iluminação 220 V.', 18: 'Escrito à mão na lista.',
    19: 'Disjuntor bipolar, com adesivo “Piscina”. Não deu para ler a corrente no vídeo.', 23: 'Existe no quadro, mas a lista só vai até o 22.',
    Timer: 'Fica à esquerda do geral, sem número e sem descrição na lista. Ainda não sei o que ele liga.', Geral: 'Disjuntor tripolar com adesivo “Geral”. Não aparece na lista.', A: 'Na lista, a letra A é “Geral”. A peça é um DR de 4 polos, que desarma quando há fuga de corrente.' };
  for (const n in obs) q(n).obs = obs[n];
  for (const i of QUADRO.itens) i.titulo = i.vazio ? 'Posição vazia' : i.txt || 'Sem descrição na lista'; }
