// Forma 1 -  Atribuição direta na declaração (valores mistos)

var dadosAluno = [ 'João' , 12345 , true ] ; 
console.log(dadosAluno); 
console.log(dadosAluno[0]) ;


// Forma 2 - Criando array vazio e atribuindo por índice

var curso = []; 
curso[0] = 'ADS';
curso[1] = 2025;
curso[3] = 'Computacao'
console.log('curso:', curso);
console.log('curso:', curso[1]);

// Forma 3 - Usando o construtor Array()

var notas = new Array(7.5, 8.9); 
console.log('notas:', notas);

// Forma 4: Atribuição de múltiplos tipos diretamente com array literal
let infoSistema = ['Ativo', 3.2, false, 'Finalizado'];
console.log('infoSistema:', infoSistema);

// Forma 5: Atualizando valores em um array existente
infoSistema[0] = 'Inativo';
infoSistema[2] = true;
console.log('infoSistema atualizado:', infoSistema);

// Forma 6: Array com tipos uniformes (booleans)
let status = [true, false, true, true];
console.log('status:', status);
console.log('Status:', status[3]);

// Forma 7: Array com strings (nomes de cursos)
let cursos = ['ADS', 'SI', 'Engenharia', 'Jogos'];
console.log('cursos:', cursos);


