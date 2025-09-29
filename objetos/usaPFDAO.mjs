
import PF from './pessoas/PF.js';
import PFDAO from './pessoas/DAOs/PFDAO.mjs'; 
import Endereco from './pessoas/Endereco.js'; 
import Telefone from './pessoas/Telefone.js'; 

const pf = new PF();
pf.setNome('Emilly');
pf.setEmail('emilly@ifb.edu.br');
pf.setCPF('222.777.888-33');

const endPF = new Endereco();
endPF.setLogradouro('QNG 30');
endPF.setCep('98495-6280');
pf.setEndereco(endPF);

const fonePF = new Telefone();
fonePF.setDdd('61');
fonePF.setNumero('99923-3427');
pf.addTelefone(fonePF);

const pfdao = new PFDAO(pf);

console.log("--- PFDAO ---");
var jsonPF = pfdao.toJSON();
pfdao.saveJSON();

console.log('JSON gerado (toJSON):', jsonPF);
console.log('JSON em string (saveJSON):', JSON.stringify(jsonPF));
console.log('JSON recuperado (recoveryJSON):', pfdao.recoveryJSON());
console.log("-------------");