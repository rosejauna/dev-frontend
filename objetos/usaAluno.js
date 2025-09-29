//     Arquivo criado dentro de uma pasta /objetos na raiz do projeto
//     Objetivo do exemplo: demonstrar a utilização dos conceitos de visibilidade de atributos e métodos e objetivos do encapsulamento


const Aluno = require('./escola/Aluno.js'); // Importa a classe Aluno localizada na subpasta - possível criar objetos e utilizar métodos definidos

const heitor = new Aluno(); // Cria uma instância do objeto Aluno chamada heitor

// joao.#matricula = 1234; - Comentário de uma tentativa incorreta de acessar o atributo privado #matricula diretamente. Isso gera erro de sintaxe, pois #matricula só pode ser acessado dentro da própria classe.


heitor.setMatricula(12345); // Permite definir o valor do atributo privado #matricula de forma segura.

heitor.setCurso("Programação"); // Define o atributo privado #curso utilizando o método público setCurso().

heitor.escola = "IFB" ;  // Define diretamente o valor do atributo público escola como "IFB". Atributos públicos são acessíveis e modificáveis fora da classe.


// console.log(joao.#matricula);  --> Erro - Comentário de tentativa incorreta de acesso direto a atributo privado. Isso também geraria erro de compilação.


console.log(heitor.getMatricula());  // Exibe o valor de #matricula por meio do getter público getMatricula(). Retorna: 12345

console.log(heitor.getCurso()); //Exibe o valor de #curso usando o método getCurso(). Retorna: "Programação"

console.log(`Escola : ${heitor.escola}`); // A utilização da CRASE exibe diretamente o valor do atributo público escola.

