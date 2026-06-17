const resultado = document.querySelector('#resultado')

const nunber_1 = Number(prompt('passe o primeiro número:'));
const nunber_2 = Number(prompt('passe o segundo número:'));

somar(nunber_1,nunber_2);

function somar(num_1,num_2){
    resultado.innerHTML = num_1 + num_2 
};


