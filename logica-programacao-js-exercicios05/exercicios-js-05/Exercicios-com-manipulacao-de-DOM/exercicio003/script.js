const btn = document.querySelector("#btn")
const texto = document.querySelector("#paragrafo")

btn.addEventListener("click", ()=>{
    texto.classList.toggle("escondido")
})