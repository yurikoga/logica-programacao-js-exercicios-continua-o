//Enunciado:As maças custam R$1,30 cada se forem compradas menos de uma dúzia, e R$ 1,00 se forem compradas pelo menos 12. Escreva um programa que leia número de maçãs compradas, calcule e escreva  o custo total da compra.´

const numeroMacas = Number(prompt(`Digite o número de maças compradas:`))

const valorUnitario = numeroMacas < 12? 1.30 : 1.00

const valorTotal = valorUnitario * numeroMacas

console.log(`
    Quantidade de maçãs: ${numeroMacas}
    Valor unitário: R$${valorUnitario.toFixed(2)}
    valorTotal: R$${valorTotal.toFixed(2)}
    `)