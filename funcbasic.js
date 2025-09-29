// Objetivo da função = definir um bloco de código reutilizável
// function <nome> (<parametros>) { o que acontece na função }

function soma (x,y)
{

  var soma = x + y ; // busquem declarar apenas variaves LET nas functions
  return soma;  // retorna a informação

}

soma (8,3); // chamar a função para executar 

function soma (x,y) // ( dados - recebe dados como parâmetro)
{

  let soma = x + y ; // busquem declarar apenas variaveis LET nas functions 
  return soma ; // (informação - processamento )

}

// chamar a função para executar

var print; //  ( não delimitar o resultado dentro da função )
print = soma (8,3); console.log(print);
print = soma (10,soma (4,5)); console.log(print) ; 

print = soma (soma(4,7),3) ; console.log(print); // valor 11 + 3 = 14
print = soma (10, soma (print, 5)); console.log(print); // valor do print 14 + 5 , + 10 = 29

print1 = soma (soma(4,7),3) ; console.log(print1);
print2 = soma (10, soma (print1, 5)); console.log(print2);
console.log(soma(print1,print2));

//tudo isso é possivel porque a variável não esta dentro da função. 

// forma menos usada no js 

const subtrair = function (x,y) { return x - y; }
console.log(subtrair(3,5));

//arrom function

const dividir = (x,y) => { return x / y }
console.log(dividir(3,5));

const multiplicar = (x,y) => { return x / y }
console.log(multiplicar(3,5));

