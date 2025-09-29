let frutas = ["maçã", "banana", "laranja","uva", "melancia"];

console.log("for:"); 
for (let x = 0; x < frutas.length; x++){
  console.log(frutas[x]);
}

console.log("while:"); 
let j = 0 
while(j < frutas.length){
  console.log(`${frutas[j]} na posição ${j}`); // facilita no resultado de saída 
  j++;

}

console.log("do..while:"); 
let k = 0 
do {
  console.log(`Fruta na posição ${k}: ${frutas[k]}`);
  k++;
} while ( k < frutas.length);


// versão alternativa do FOR, adequada para array de objetos
console.log("for...of");
for(let fruta of frutas) {
  console.log("Fruta:", fruta);
}
