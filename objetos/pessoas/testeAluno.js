const Disciplina = require('./Disciplina.js');
const PF = require('./PF.js')

class Aluno extends PF {

  #matricula;
  #curso;
  #disciplina; 

// começa com '20' and(E) ter 8 caracteres 

// if ( () && () ) {} - só aceita true (verdade) 
setMatricula(matricula) {
  if((matricula.startsWith('20')) && (matricula.length === 8)) {
    this.#matricula = matricula;
     return true;
     }  else {
       return false; 
  }
}
 
getMatricula(){
return this.#matricula; 
}

// O nome do curso tem de ser Desenv. de Soft OR(ou) ADS
setCurso(curso) {

// if(() || ()) {...} else {...}
  
  if((curso === 'Desenvolvimento de Software') || (curso === 'ADS')) {
    this.#curso = curso;
     return true;
     }  else {
       return false; 
  }
}

getCurso() {
return this.#curso; 
 }


setDisciplina() {
  this.#disciplina = disciplina;
}

getDisciplina() {
  return this.#disciplina;
 }
}

module.exports = Aluno;

const aluno = new Aluno(); 
const disciplina = new Disciplina();

aluno.setNome('Jose');


disciplina.setNome('FrontEnd');

aluno.setDisciplina('Disciplina'); 
console.log(aluno.getDisciplina().getNome())

resposta = aluno.setMatricula('20668800');
console.log(resposta)

resposta = aluno.setCurso('Desenvolvimento de Software');
if(resposta) { 
}
console.log(aluno.getCurso()); 

/*
   - Operador aritmético
   - Operadores de Comparação (>, <, ==, !=)
       ---> Contruir expressões de teste;
   - Operadores Lógicos
       ---> Construir expressões compostas
    ! (negação) --> !('5' == 5) -> false
  && (And ou E) 
      --> ('5' == 5) && ('5' === 5) ->  false
  || (OR ou OU)
      --> ('5' == 5) || ('5' === 5) --> true	

*/