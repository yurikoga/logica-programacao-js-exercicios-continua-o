const resultado = document.querySelector('#resultado')

const numero = Number(prompt('Digite o valor em Dólares'))

const conversao = numero * 5.65

resultado.innerHTML = `${numero.toLocaleString('en-US',{style:'currency', currency:'USD'})} Dólares equivale a ${conversao.toLocaleString('pt-BR',{style:'currency', currency:'BRL'})} Reais`