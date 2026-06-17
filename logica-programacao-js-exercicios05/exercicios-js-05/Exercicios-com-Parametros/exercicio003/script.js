const viewHTML = document.querySelector('#view')

const string = prompt(`Digite uma palavra`)

formatarTexto(string)

function formatarTexto(palavra){

    let formatacao = palavra.toLocaleUpperCase()
    let contador = 0

/* length para indicar que eu quero o tamanho */
    for(let i = 0; i < formatacao.length; i++){
        if(formatacao[i].charCodeAt() >= 65 && formatacao[i].charCodeAt() <= 90){
            contador++ 
        }
    }

    viewHTML.innerHTML = `${formatacao} (${contador} caracteres)`

}

