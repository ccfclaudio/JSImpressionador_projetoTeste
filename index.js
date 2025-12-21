import { turboLogger } from './turboLogger.js';

console.log('estou usando o GitHub');
turboLogger('estou aprendendo o fluxo do git', 'red');
turboLogger('Daniel, o DEV, deixou sua contribuição nesse projeto.', 'white');
turboLogger(
  'Eu consegui criar uma nova mensagem sem afetar a versao principal do sistema!',
  'darkgreen'
);
