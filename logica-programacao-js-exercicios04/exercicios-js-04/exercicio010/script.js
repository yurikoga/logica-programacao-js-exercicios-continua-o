/* Peça ao usuário que insira a velocidade (em km/h) e o tempo (em horas) de uma viagem. Calcule e exiba a distância percorrida, usando a fórmula:
Distância=Velocidade×Tempo */

const velocidade = prompt("Digite a velocidade em km/h:")

const tempo = prompt('agora, digite o tempo em horas:')

console.log(`Distancia percorrida = ${velocidade*tempo}Km`)