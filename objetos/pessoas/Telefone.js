class Telefone { 

#ddd;
#numero;


#pessoas = [];
setPessoa(pessoas) {
  if (pessoas) {
    this.#pessoas.push(pessoas);
      return true;
    } else {
      return false;
    }
  }

  getPessoas() {
    return this.#pessoas;
  }

setDdd(ddd) {
  if(ddd) {
    this.#ddd = ddd;
     return true; 
  } else { 
      return false;
  }
}

getDdd() {
  return this.#ddd;
 }


setNumero(numero) {
  if(numero) {
    this.#numero = numero;
     return true; 
  } else { 
      return false;
  }
}

getNumero() {
  return this.#numero;
 }
}


module.exports = Telefone; 