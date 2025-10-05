class Pessoa {
    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
    }


apresentar(){
    return `olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`

}
}

const pessoa1 = new Pessoa("Raissa", 26);
const pessoa2 = new Pessoa("Alefe", 30);

console.log(pessoa1.apresentar());
console.log(pessoa2.apresentar());
