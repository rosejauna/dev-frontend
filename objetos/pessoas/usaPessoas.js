//     Objetivo do exemplo: demonstrar a utilização dos conceitos de encapsulamento (com adição de condicionais) e Herança (classes Pessoa e PF disponíveis na pasta /objetos/pessoas)

// ============= console.log("==== Objeto Pessoa =====");

const Pessoa = require('./pessoas/Pessoa.js')

const x = new Pessoa(); //Cria uma nova instância da classe Pessoa.


resposta = x.setNome('Raiane');
console.log(resposta);
  if (resposta) {
  console.log(x.getNome());
}   else {  
      console.log("Nome Vazio!");
}

resposta = x.setEmail("raiane@gmail.com");
  if (resposta) { 
    console.log(x.getEmail());
  }  else { 
      console.log("Email vazio!")

}

resposta = x.setCor("Roxo");
  if (resposta) { 
    console.log(x.getCor());
  }  else { 
      console.log("Cor não Definida!")

}
console.log(resposta);

// ============= console.log ("==== Objeto PF =====");

const PF = require('./PF');

const y = new PF();  //Cria uma nova instância da classe Pessoa.


resposta = y.setNome('Pedro');
console.log(resposta);
if (resposta) {
  console.log(y.getNome());
} else {
  console.log("Nome vazio");
}

resposta = y.setEmail('');
console.log(resposta);
if (resposta) {
  console.log(y.getEmail());
} else {
  console.log("Email vazio");
}

resposta = y.setCPF('123456789-10');
console.log(resposta);
if (resposta) {
  console.log(y.getCPF());
} else {
  console.log("CPF vazio");
}
                                      
