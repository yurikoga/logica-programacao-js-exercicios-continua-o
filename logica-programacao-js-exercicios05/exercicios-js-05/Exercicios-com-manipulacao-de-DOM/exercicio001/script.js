const titulo = document.querySelector('#titulo')
const btn = document.querySelector('#alterarTitulo')

btn.addEventListener("click", () => {
    titulo.innerHTML = "Tudo Bem?"
})