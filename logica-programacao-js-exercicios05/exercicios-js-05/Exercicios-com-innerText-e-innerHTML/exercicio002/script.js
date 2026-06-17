const btn = document.querySelector('#botao')
const texto = document.querySelector('#campo_texto')
const resultado = document.querySelector('#view')

btn.addEventListener('click',()=>{
    resultado.innerHTML = `
        <i>${texto.value}</i>
        +
        <b>${texto.value}</b>
        =
        <b><i>${texto.value}</i></b>
    `
})