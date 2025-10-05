async function exemplo(){
    console.log("Início");


let resultado = await new Promise(resolve =>{
    setTimeout(() => resolve ("processo finalizado!"), 2000);

});

console.log(resultado);
console.log("Fim");
}

exemplo();

/*
O que acontece:
1. console.log("Início") roda na hora. 
2. await espera 2 segundos (setTimeout).
3. Só depois aparece Processo finalizado!
4. E por último, fim



*/

async function pedirPizza(){
    console.log("Fiz o pedido ")


    let pizza = await new Promise(resolve => {
        setTimeout(() => resolve("Pizza pronta"), 5000);

    });
    console.log(pizza);
    console.log("Agora posso beber refrigerante");
}
pedirPizza();