// só existe 151 pokémon
// o resto é frescura
// 6 pokemons

// let nomePokemon1 = "Arceus"
// let nomePokemon2 = "Rayquaza"
// let nomePokemon3 = "Mewtwo"
// let nomePokemon4 = "Giratina"
// let nomePokemon5 = "Kyogre"
// let nomePokemon6 = "Groudon"

// let tipoPokemon1 = "Normal"
// let tipoPokemon2 = "Dragão"
// let tipoPokemon3 = "Psíquico"
// let tipoPokemon4 = "Fantasma"
// let tipoPokemon5 = "Água"
// let tipoPokemon6 = "Terra"
// pokemon1.defesa = 90 // atualizar qualquer informação

let pokemon1 = {
    //chave: valor
    nome: "Arceus",
    tipo: "Normal",
    habilidade: "Multitype",
    atack: 120,
    defesa: 120,
    apresentação: function () {
        // this = ele é uma ref a ele msm
        return `Dados Pokemon \nNome: ${this.nome} \nTipo: ${this.tipo} \nHabilidade: ${this.habilidade}`
    }
}

console.log(pokemon1.apresentação())









let subaru = {
    Nome: "Subaru Natsuki",
    Idade: 17,
    Aniversário: "1/04",
    Altura: "1,73",
    Habilidade: "Retorno pela Morte",
    apresentação: function () {
        return `Dados do Subaru \nNome ${this.Nome} \nIdade ${this.Idade} \nNiver ${this.Aniversário} \nAltura ${this.Altura} \nHabilidade ${this.Habilidade}`
    }
}

console.log(subaru.apresentação())




































