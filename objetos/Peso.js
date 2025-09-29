/* -- comentário de bloco 

Classe - estrutura que eu representar 
--> Atributos (caracteristicas, propriedades)
--> Métodos (ações, funcionalidades) vinculadas aos atributos 
--> Objetos ( instancia da classe )
*/

class Pessoa {


  constructor (peso, altura)
{
  this.peso = peso;
  this.altura = altura;
}
  imc ()

  {
    let imc = this.peso / (this.altura * this.altura);
    return imc; 
  }

}

module.exports = Pessoa;