class Aluno {

#matricula; // visibilidade é privada   -  atributo privado - usando o prefixo #
#curso;
escola; // atributo público


setMatricula(matricula) {
  this.#matricula = matricula;
}

getMatricula() {
  return this.#matricula;
 }

setCurso(curso) {
  this.#curso = curso;
} 

getCurso() {
  return this.#curso;
 }
}

module.exports = Aluno;