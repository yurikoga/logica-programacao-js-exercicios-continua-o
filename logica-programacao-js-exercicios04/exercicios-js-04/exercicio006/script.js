//Peça ao usuário que insira uma nota de 0 a 100. Classifique a nota em conceitos de acordo com a tabela abaixo e exiba o conceito:
//Nota maior ou igual a 90: "A"
//Nota entre 80 e 89: "B"
//Nota entre 70 e 79: "C"
//Nota entre 60 e 69: "D"
//Nota abaixo de 60: "F"

const nota = Number(prompt(`Digie uma nota de 0 a 100:`))
const conceito = nota >= 90? "A":
nota >= 80 && nota <=89? "B":
nota >= 70 && nota <=79? "C":
nota >= 60 && nota <=69? "D":"F"
console.log(`Conceito para ${nota} é ${conceito}`)


