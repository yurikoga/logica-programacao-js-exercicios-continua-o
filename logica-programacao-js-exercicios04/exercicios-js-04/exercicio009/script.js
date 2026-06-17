/* Peça ao usuário que insira uma temperatura em graus Fahrenheit. Calcule e exiba a temperatura equivalente em graus Celsius, utilizando a fórmula:
Celsius = (Fahrenheit−32) * 9/5
Exiba o resultado com duas casas decimais */

const fahrenheit = prompt('Digite a temperatura em Fahrenheit:')

const celsius = (fahrenheit-32)/(9/5)

console.log(`${fahrenheit} é igual a ${celsius.toFixed(2)}`)