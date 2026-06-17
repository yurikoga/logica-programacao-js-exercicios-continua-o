//Peça ao usuário que insira uma temperatura em graus Celsius. Verifique e exiba uma mensagem de acordo com as seguintes condições:
//Se a temperatura for menor que 0, exiba "Muito Frio".
//Se estiver entre 0 e 20, exiba "Frio".
//Se estiver entre 21 e 30, exiba "Agradável".
//Se for maior que 30, exiba "Calor"


const temperatura = Number(prompt(`Digite a temperatura:`))

const clima = temperatura < 0?"Muito Frio": temperatura >= 0 && temperatura <= 20?"Frio": temperatura >= 21 && temperatura <= 30?"Agradável":"Calor"

console.log(clima)