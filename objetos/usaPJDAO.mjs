// código construído na pasta "/pessoas/usaPJDAO.mjs"

import PJ from './pessoas/PJ.js';                      // Importa a classe Pessoa Jurídica
import PJDAO from './pessoas/DAOs/PJDAO.mjs';          // Importa a DAO que manipula objetos PJ

import Endereco from './pessoas/Endereco.js';          // Importa a classe Endereco
import Telefone from './pessoas/Telefone.js';          // Importa a classe Telefone
import IE from './pessoas/IE/IEclss.js';               // Importa a classe Inscrição Estadual (IE)

// ========== Criação do objeto PJ ==========

const pj = new PJ();                                   // Cria instância de Pessoa Jurídica
pj.setNome("Pedro");                                   // Define o nome
pj.setEmail("pedro@ifb.edu.br");                       // Define o e-mail com validação
pj.setCNPJ("1234567890/0001-99");                      // Define o CNPJ com validação mínima de tamanho

// ========== Endereço ==========

const end = new Endereco();                            // Cria objeto endereço

end.setLogradouro("QNM 40");                           // Define logradouro
end.setCep("12345-678");                               // Define CEP
pj.setEndereco(end);                                   // Associa endereço à pessoa jurídica

// ========== Telefones ==========

const fone = new Telefone();                           
fone.setDdd("61");                                     // Define DDD
fone.setNumero("99999-8888");                          // Define número
pj.addTelefone(fone);                                  // Adiciona telefone ao array da PJ

const fone2 = new Telefone();                          
fone2.setDdd("62");                                     
fone2.setNumero("99999-7777");                          
pj.addTelefone(fone2);                                  

// ========== Inscrição Estadual ==========

const ie = new IE();                                    
ie.setNumero('123456');                                 //  Define número da IE
ie.setEstado('SP');                                     //  Define estado
ie.setDataRegistro(new Date());                         //  Define a data de registro (hoje)
pj.setIE(ie);                                           //  Associa a IE à PJ

// ========== DAO: Serialização, Salvamento e Leitura ==========

const pjdao = new PJDAO(pj);                            //  Cria DAO passando o objeto PJ

var x = pjdao.toJSON();                                 //  Gera o JSON do objeto
pjdao.saveJSON();                                       //  Salva no "localStorage" simulado

console.log(x);                                         //  Exibe o objeto JSON diretamente
console.log(JSON.stringify(x));                         //  Exibe o objeto convertido em string JSON
console.log(pjdao.recoveryJSON());                      //  Lê do localStorage e exibe a versão recuperada
