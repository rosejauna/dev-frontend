const Pessoa = require('./Pessoa.js'); // importei a classe 

const joao = new Pessoa("João da Silva", 80, 1.80);

console.log(joao.imc());
console.log(joao.peso); 

const maria = new Pessoa("Maria Silveira", 60, 1.65);

console.log(maria.imc());
console.log(maria.altura);


const maira = new Pessoa(); // atribuir os valores depois 
maira.peso = 90;      // atributo
maira.altura = 1.60;  // atributo
console.log(maira.imc()); // método