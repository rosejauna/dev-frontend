const Telefone = require('./Telefone');
const Endereco = require('./Endereco');

class Pessoa {

  #nome;    
  #email;

  // Declara dois atributos privados com #, acessíveis apenas dentro da própria classe. Boa prática para encapsular dados sensíveis.

  // Classes Relacionadas com Pessoa relacionamento simples de 1-N e N-N
  #endereco;
  #telefones = [];

   //Getter público que retorna o valor do e-mail encapsulado.

   setEndereco(endereco) {
    if (endereco instanceof Endereco) {
      this.#endereco = endereco;
      endereco.setPessoa(this); // referência cruzada
      return true;
    } else {
      return false;
    }
  }

  getEndereco() {
    return this.#endereco;
  }

  addTelefone(telefone){
    if (telefone instanceof Telefone){
      this.#telefones.push(telefone);
      telefone.setPessoa(this); // referencia cruzada
      return true;
    }else{
      return false;
    }

  }
  getTelefones(){
    return this.#telefones;
  }
  

  setNome(nome) {
    if(nome) { 
      this.#nome = nome; 
        return true; 
  }       else { 
             return false;
    }
  }
  
  // Retorna true se a operação foi bem-sucedida, e false caso contrário. Exemplo de encapsulamento com validação

  getNome() {
    return this.#nome;
  }

  //Retorna o valor do atributo privado #nome.

  setEmail(email) {
    if (email) { 
      this.#email = email;
        return true; 
    }     else { 
           return false;
    }
  }
  
  getEmail() {
    return this.#email;
  }
}

// Exporta a classe Pessoa como um módulo para uso em outros arquivos com require()

module.exports = Pessoa; 