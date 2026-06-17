//Peça ao usuário que insira três números inteiros diferentes. Use operadores relacionais para determinar qual é o maior número e exiba o resultado.

let arrayNumeros = []

for(let x=0; x<3; x++){
    arrayNumeros.push(Number(prompt(`Digite o ${x+1}° número:`)))
}

const maior = arrayNumeros[0] > arrayNumeros[1] && arrayNumeros[0] > arrayNumeros[2]? arrayNumeros[0]:arrayNumeros[1] > arrayNumeros[2]? arrayNumeros[1]:arrayNumeros[2]

console.log(`O mior número digitado é: ${maior}`)