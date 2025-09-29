// comando que importa as funcoes somar() e subtrair() para serem reutilizadas 

const calculadora = require('./bib/criamodulo.js'); 

var x = 10, y = 30; 
console.log(calculadora.somar(x,y)) 
console.log(calculadora.subtrair(y,x)) 

// tenha atenção que o console.log imprime a informação e quem executa o valor é (calculadora.somar(x,y));