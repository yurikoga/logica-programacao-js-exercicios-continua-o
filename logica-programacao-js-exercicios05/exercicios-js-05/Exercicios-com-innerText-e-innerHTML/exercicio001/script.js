const resultado = document.querySelector('#view');
const texto = document.querySelector('#campo_texto');
const btn = document.querySelector('#botao');

btn.addEventListener('click',()=>{
    resultado.innerText = texto.value
})