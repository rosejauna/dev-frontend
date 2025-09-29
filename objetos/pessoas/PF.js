
// Objetivo do exemplo: demonstrar conceitos de Herança, bem como encapsulamento adicionados de condicionais

const Pessoa = require('./Pessoa')
const Titulo = require('./Titulo');


class PF extends Pessoa {   // Utiliza o comando extends para herdar atributos e métodos públicos da classe Pessoa.


#cpf;
#titulo; // 10: Relacionamento 1 - 1 com a classe Titulo
  
  setCPF(cpf) {
    if(cpf){
      this.#cpf = cpf;
       return true;
       }  else {
         return false; 
    }
  }

// Define um setter com validação condicional: Verifica se o valor cpf é válido (não vazio ou nulo). Em caso positivo, atribui ao atributo privado e retorna true. Caso contrário, retorna false. (valor boolean)
  
getCPF(){
  return this.#cpf; 
 }

// Método getter que retorna o valor armazenado no atributo privado #cpf.


setTitulo(titulo){
  if(titulo instanceof Titulo){
    this.#titulo = titulo;
    titulo.setPF(this); // referencia cruzada
    return true;
  }else{
    return false;
  }
}
getTitulo(){
 return this.#titulo;
 }
}
module.exports = PF;


// const x = new PF();
//var resposta = x.setNome('Heitor');
//if(resposta) {
//console.log(x.getNome()); 
//} else {
//console.log("Nome Inválido")
// } 
//var resposta = x.setEmail('heitor@gmail.com');
//if(resposta) {
//  console.log(x.getEmail()); 
// } else {
// console.log("Email Inválido")
// }

// var resposta = x.setCPF('123.456.789-01');
// if(resposta) {
// console.log(x.getCPF()); 
// } else {
// console.log("CPF Inválido")
// } 


/// demonstrar conceitos de Herança 