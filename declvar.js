var x = 6 ; // variável global
console.log(x); // (x) parametros externos da função 

{ //inicio do bloco 
  var y = 5 ; //global
  x = 11 ;
  let w = 8 ; //local do bloco 
  console.log(w);
} // fim do bloco 
console.log(y);

const z = 10 ; //imutável - não pode mudar o valor - variável constante 
console.log(x);
console.log(z);

// z = 20 ; console.log(z) ; // erro - por ser uma variável constante 

// VARIAVEL GLOBAIS E LOCAIS
{   // bloco de códigos
  let z = 4;
  console.log(x);
  console.log(y);
  console.log(z);  
}

//console.log(z);  <-- Essa linha, se descomentada, gera erro pois local ao bloco acima 
