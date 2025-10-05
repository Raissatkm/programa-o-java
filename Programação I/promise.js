/*
1. O que é promise?

Uma Promise(promessa) é um objeto que representa algo que acontece no futuro:

. pendente(pending) => ainda não terminou 
. resolvida(fulfilled) => terminou com sucesso.
. rejeitada(rejected) => terminou com erro.



*/

let promessa = new Promise((resolve, reject) =>{
    let sucesso = true;

    if (sucesso){
        resolve("Deu certo!");
    }else{
        reject("Deu errado");
    }
});

promessa.then(resultado => console.log(resultado))
        .catch(erro => console.log(erro));