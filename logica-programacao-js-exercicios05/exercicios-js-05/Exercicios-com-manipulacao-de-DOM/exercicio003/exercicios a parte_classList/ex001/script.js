/* Contexto: Você está criando uma página de cadastro e precisa de um botão que mostre as letras miúdas dos "Termos e Condições".

HTML: Crie um botão com o texto "Ler Termos de Uso" e, logo abaixo, um parágrafo (<p>) com um texto longo qualquer. O parágrafo deve começar escondido assim que a página carregar.

CSS: Crie uma classe chamada oculto que aplique display: none.

JavaScript: Adicione um evento de clique no botão. Ao clicar, use o toggle para alternar a classe oculto no parágrafo. */

const btn = document.querySelector("#btn")
const texto = document.querySelector("#p")

btn.addEventListener("click",()=>{
    texto.classList.toggle("oculto")
})
