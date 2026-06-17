const numero = document.querySelector('#input_numero')
const btn = document.querySelector('#btn')
const resultado = document.querySelector('#resultado')

btn.addEventListener('click', ()=>{
    resultado.innerHTML = ''

    let quadrado = (numero.value)**2
    resultado.innerHTML = quadrado
})