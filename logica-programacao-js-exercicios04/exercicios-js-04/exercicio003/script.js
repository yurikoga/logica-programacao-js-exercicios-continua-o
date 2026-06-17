//Peça ao usuário que insira o valor de uma compra. Se o valor for superior a R$100, aplique um desconto de 10% e exiba o valor final. Caso contrário, exiba o valor original

const valorCompra = Number(prompt(`Digite o valor da compra:`))

const desconto = valorCompra > 100? valorCompra - (valorCompra*0.10) + "(Desconto de 10%)": valorCompra ;

console.log(`Valor Toatl: ${desconto}`)