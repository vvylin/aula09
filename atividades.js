class Livro {
    constructor (nomeTitulo, nomeAutor, nAno, nomeGenero) {
        this.titulo = nomeTitulo
        this.autor = nomeAutor
        this.ano = nAno
        this.genero = nomeGenero
    }

    apresentarLivro() {
        return `Esse livro se chama ${this.titulo}, o nome do autor é ${this.autor}, foi lançado em ${this.ano} e o genero dele é ${this.genero}`
    }

}

let livro1 = new Livro("O Diario de Anne Frank", "Anne Frank", "1947", "Autobiográfico")
let livro2 = new Livro("Verity", "Colleen Hoover", "2018", "Thriller Psicológico")
let livro3 = new Livro("A Empregada", "Freida McFadden", "2023", "Suspense")

console.log(livro1.titulo)

console.log(livro1.apresentarLivro())
console.log(livro2.apresentarLivro())
console.log(livro3.apresentarLivro())

console.log(livro2.genero)

livro2.genero = "Suspense"
console.log(livro2.apresentarLivro())

//////////////////////////////////////////////

class Funcionario {
    constructor (nomeFun, nomeCargo, nSalario, horasTrabalhadas) {
        this.funcionario = nomeFun
        this.cargo = nomeCargo
        this.salario = nSalario
        this.horas = horasTrabalhadas
    }

    mostrarDados() {
        return `O funcionario se chama ${this.funcionario}, o cargo dele é ${this.cargo}, recebe R$${this.salario} e trabalha por ${this.horas}`
    }

    aumentarSalario(percentual) {
       this.salario += this.salario * percentual
    }
}

let fun1 = new Funcionario("Maria", "Analista", 1500, "40 horas")
let fun2 = new Funcionario("Lucas", "Téc. de Suporte de TI", 2500, "45 horas")

console.log(fun1.mostrarDados())
console.log(fun2.mostrarDados())

fun1.aumentarSalario(0.10)
console.log(fun1.salario)

fun2.aumentarSalario(0.15)
console.log(fun2.salario)

console.log(fun1.mostrarDados())
console.log(fun2.mostrarDados())

fun1.cargo = "Desempregada"
console.log(fun1.cargo)

//////////////////////////////////////////////

class Jogo {
    constructor (nJogo, nGenero, nPlataforma, nhorasJogadas, nNota) {
        this.jogo = nJogo
        this.genero = nGenero
        this.plataforma = nPlataforma
        this.horas = nhorasJogadas
        this.nota = nNota
    }

    mostrarJogo() {
        return `Após ${this.horas} horas explorando o mundo aberto de ${this.jogo}, esse clássico de ${this.genero} no ${this.plataforma} garantiu minha nota ${this.nota}`
    }

    registrarHoras(horasAdi) {
        this.horas += horasAdi
    }

    avaliarJogo(novaNota) {
    if (novaNota >= 0 && novaNota <= 10) {
        this.nota = novaNota
        console.log("Nota atualizada com sucesso!")
    } else {
        console.log("Nota inválida!")
        }
    }
}

let jogo1 = new Jogo("Red Dead Redemption 2", "Ação", "PC", 150, 10)
let jogo2 = new Jogo("Hollow Knight", "Metroidvania", "PC", 80, 7)
let jogo3 = new Jogo("Resident Evil 2", "Survival Horror", "PC", 350, 9)

console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())

jogo1.registrarHoras(5)
console.log(jogo1.horas)

jogo2.registrarHoras(12)
console.log(jogo2.horas)

jogo1.nota = 9
console.log(jogo1.nota)

jogo2.avaliarJogo(11)
console.log(jogo2.nota)

console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())

jogo3.registrarHoras(100)
console.log(jogo3.horas)

//////////////////////////////////////////////

class AlunoAcademia {
    constructor (nomeA, idadeA, planoA, mensalA, diasTreinados) {
        this.nome = nomeA
        this.idade = idadeA
        this.plano = planoA
        this.mensal = mensalA
        this.diasTre = diasTreinados
    }

    mostrarDados() {
        return `O cliente ${this.nome}, de ${this.idade} anos, está matriculado no plano ${this.plano} com mensalidade de ${this.mensal} e já acumulou ${this.diasTre} dias treinados este mês.`
    }

    registrarTreino(diaAdi) {
        this.diasTre += diaAdi
    }

    alterarPlano(planoA, mensalA) {
        this.plano = planoA
        this.mensal = mensalA
    }

}

let pessoaA1 = new AlunoAcademia("Paulo", 23, "anual", "R$ 119,90", 15)
let pessoaA2 = new AlunoAcademia("Paula", 22, "mensal", "R$ 14,90", 18)
let pessoaA3 = new AlunoAcademia("Lucas", 25, "anual", "R$ 119,90", 20)

console.log(pessoaA1.mostrarDados())
console.log(pessoaA2.mostrarDados())
console.log(pessoaA3.mostrarDados())

pessoaA1.registrarTreino(3)
console.log(pessoaA1.diasTre)

pessoaA2.registrarTreino(5)
console.log(pessoaA2.diasTre)

pessoaA3.alterarPlano("mensal", "R$ 14,90")

console.log(pessoaA1.mostrarDados())
console.log(pessoaA2.mostrarDados())
console.log(pessoaA3.mostrarDados())

//////////////////////////////////////////////

class Tarefa {
    constructor (tTitulo, tDescricao, tResponsavel, tPrioridade, tConcluida) {
        this.titulo = tTitulo
        this.descricao = 
    }
}