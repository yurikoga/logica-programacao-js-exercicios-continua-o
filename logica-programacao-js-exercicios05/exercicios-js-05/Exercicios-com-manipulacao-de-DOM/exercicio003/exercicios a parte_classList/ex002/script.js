/* Exercício 2: O Botão de "Favoritar" / Curtir (Nível: Médio)

Contexto: Sabe o botão de "Coração" do Instagram ou de "Gostei" do YouTube? Vamos criar essa lógica visual.

HTML: Crie um botão simples com um texto ou símbolo (ex: um emoji de coração vazio 🤍 ou a palavra "Curtir").

CSS: Crie uma classe CSS chamada ativo. Ela deve mudar radicalmente o visual do botão: mude a cor de fundo para vermelho, a cor do texto para branco e adicione uma borda arredondada.

JavaScript: Ao clicar no botão, faça um toggle da classe ativo nele mesmo.

Desafio Extra: Use um if/else junto com .classList.contains("ativo") para mudar o texto do botão: se estiver ativo, o texto muda para "Curtido! ❤️"; se não estiver, volta para "Curtir". */

const btn = document.querySelector("#botao")

btn.addEventListener("click",()=>{
    
    if(btn.classList.contains("ativo")){
        btn.classList.remove("ativo")
        btn.innerHTML = "Curtir"
    }else{
        btn.classList.add("ativo")
        btn.innerHTML = "Curtido"
    }

})