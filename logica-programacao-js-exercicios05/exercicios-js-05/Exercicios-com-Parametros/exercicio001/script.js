const mensagem = document.querySelector('#saudacao')
const nome = prompt('Digite seu nome:')
digaOla(nome)
function digaOla(nome){
    mensagem.innerHTML = `Olá, ${nome}`
}