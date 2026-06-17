/* Peça ao usuário que insira sua idade. Verifique e exiba o tipo de ingresso 
apropriado:
Menores de 12 anos: "Infantil".
Entre 12 e 17 anos: "Adolescente".
Entre 18 e 64 anos: "Adulto".
Acima de 64 anos: "Sênior". */

const idade = prompt(`Digite sua idade:`)

const ingresso = idade < 12? 'Infantil': idade >= 12 && idade <= 17?'Adolescente': idade >= 18 && idade <= 64?'Adulto':'Sênior'

console.log(`Tipo de ingresso para ${idade} anos de idade é "${ingresso}"`)