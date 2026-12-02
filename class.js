// criando classes
// nome
// idade 
// profissao

class Pessoa {
    constructor(nomePessoa, idadePessoa, profissaoPessoa) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa

    }

    quemSouEu() {
        return `Oi, eu sou a ${this.nome}, tenho ${this.idade} anos, sou ${this.profissao}`
    }

    atualizarProfissao(novaProfissao) {

        if (novaProfissao !== "") {
            console.log("Por favor informe uma profissão válida!")
            return false
        }
        this.profissao = novaProfissao
    }

    atualizarEndereco(lougradouro, nCasa) {
        if (lougradouro != "" && nCasa >= 0) {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não cadastrado, por favor revise!")
        }
    }

    imprimirEndereco() {
        return `Meu endereço é ${this.lougradouro}, número ${this.nCasa}`
    }
}


let pessoa1 = new Pessoa("Isabella", 17, "Estudante")
let pessoa2 = new Pessoa("Rosangela", 44, "Professora")

console.log(pessoa1.quemSouEu())
console.log(pessoa2.quemSouEu())

pessoa1.atualizarEndereco("Rua das Flores", 67)
console.log(pessoa1.imprimirEndereco())