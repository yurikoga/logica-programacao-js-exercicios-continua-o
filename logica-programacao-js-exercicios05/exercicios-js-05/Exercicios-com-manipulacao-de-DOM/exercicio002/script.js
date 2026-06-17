const btn = document.querySelector("#addItem")
const lista = document.querySelector("#lista")

btn.addEventListener("click",()=>{
    lista.innerHTML += "<li>Novo Item</li>"
    /* O innerHTML espera receber uma string */
})