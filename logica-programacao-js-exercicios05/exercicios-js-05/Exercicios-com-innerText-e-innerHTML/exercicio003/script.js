const texto = document.querySelector('#campo_texto')
const btn = document.querySelector('#botao')
const lista = document.querySelector('#lista')
const item = document.querySelector('.item')

btn.addEventListener('click', ()=>{
    lista.innerHTML += `<li class="item">${texto.value}</li>`
    texto.value = ''
})