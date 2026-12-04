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
        this.descricao = tDescricao
        this.responsavel = tResponsavel
        this.prioridade = tPrioridade
        this.concluida = tConcluida
    }

    concluirTarefa() {
    this.concluida = true;
    }

    reabrirTarefa() {
    this.concluida = false;
    }

}

    let tarefa1 = new Tarefa(
    "Estudar JavaScript",
    "Praticar classes e objetos",
    "Bella",
    "Alta",
    false
)

    let tarefa2 = new Tarefa(
    "Fazer atividade",
    "Resolver exercícios",
    "Daniel",
    "Média",
    false
)

    let tarefa3 = new Tarefa(
    "Organizar arquivos",
    "Separar documentos",
    "Ana",
    "Baixa",
    false
)

    let tarefa4 = new Tarefa(
    "Entregar projeto",
    "Finalizar o site",
    "Carlos",
    "Alta",
    false
)

tarefa1.mostrarTarefa()
tarefa2.mostrarTarefa()
tarefa3.mostrarTarefa()
tarefa4.mostrarTarefa()

tarefa1.concluirTarefa()

tarefa3.concluirTarefa()

tarefa1.reabrirTarefa()

tarefa1.mostrarTarefa()
tarefa2.mostrarTarefa()
tarefa3.mostrarTarefa()
tarefa4.mostrarTarefa()

tarefa2.responsavel = "Pedro"

tarefa2.mostrarTarefa()

//////////////////////////////////////////////

class Estoque {
    constructor(EProduto, Ecodigo, Equantidade, Epreco) {
        this.nomeProduto = EProduto
        this.codigo = Ecodigo
        this.quantidade = Equantidade
        this.preco = Epreco
    }

    mostrarEstoque() {
    console.log("Produto: " + this.nomeProduto)
    console.log("Código: " + this.codigo)
    console.log("Quantidade: " + this.quantidade)
    console.log("Preço: R$ " + this.preco)
    }

    adicionarEstoque(quantidade) {
    this.quantidade += quantidade
    }

    retirarEstoque(quantidade) {
    if (quantidade <= this.quantidade) {
        this.quantidade -= quantidade
        console.log("Retirada realizada com sucesso!")
    } else {
        console.log("Quantidade insuficiente no estoque!")
        }
    }

    calcularValorEstoque() {
    let total = this.quantidade * this.preco

    console.log("Valor total: R$ " + total.toFixed(2))
    } 
}

let produto1 = new Estoque("Notebook", 101, 10, 2500)
let produto2 = new Estoque("Mouse", 102, 15, 50)
let produto3 = new Estoque("Teclado", 103, 3, 120)

produto1.mostrarEstoque()
produto2.mostrarEstoque()
produto3.mostrarEstoque()

produto1.adicionarEstoque(20)

produto2.retirarEstoque(5)

produto3.retirarEstoque(10)

produto1.calcularValorEstoque()
produto2.calcularValorEstoque()
produto3.calcularValorEstoque()

produto1.mostrarEstoque()
produto2.mostrarEstoque()
produto3.mostrarEstoque()

//////////////////////////////////////////////

class CarroAluguel {
    constructor(Cmarca, Cmodelo, Cano, CvalorDiaria, Cdisponivel) {
        this.marca = Cmarca
        this.modelo = Cmodelo
        this.ano = Cano
        this.valorDiaria = CvalorDiaria
        this.disponivel = Cdisponivel
    }

    mostrarVeiculo() {
    console.log("Marca: " + this.marca)
    console.log("Modelo: " + this.modelo)
    console.log("Ano: " + this.ano)
    console.log("Valor da diária: R$ " + this.valorDiaria)
    console.log("Disponível: " + this.disponivel)
    }

    calcularAluguel(dias) {
    let total = this.valorDiaria * dias

    console.log("Valor do aluguel: R$ " + total.toFixed(2))
    }

    alugarVeiculo() {
    if (this.disponivel == true) {
        this.disponivel = false
        console.log("Aluguel realizado com sucesso!")
    } else {
        console.log("O veículo já está alugado!")
        }
    }

    devolverVeiculo() {
    this.disponivel = true
    console.log("Veículo devolvido com sucesso!")
    }
}

let carro1 = new CarroAluguel("Toyota", "Corolla", 2023, 150, true)
let carro2 = new CarroAluguel("Honda", "Civic", 2022, 180, true)
let carro3 = new CarroAluguel("Volkswagen", "Polo", 2024, 120, true)

carro1.mostrarVeiculo()
carro2.mostrarVeiculo()
carro3.mostrarVeiculo()

carro1.calcularAluguel(5)

carro2.calcularAluguel(3)

carro1.alugarVeiculo()
carro2.alugarVeiculo()
carro3.alugarVeiculo()

carro1.alugarVeiculo()

carro2.devolverVeiculo()

carro2.alugarVeiculo()

carro1.mostrarVeiculo()
carro2.mostrarVeiculo()
carro3.mostrarVeiculo()

//////////////////////////////////////////////

class Curso {
    constructor(Cnome, Cprofessor, CcargaHoraria, Cvagas, CalunosMatriculados) {
        this.nome = Cnome
        this.professor = Cprofessor
        this.cargaHoraria = CcargaHoraria
        this.vagas = Cvagas
        this.alunosMatriculados = CalunosMatriculados
    }

    mostrarCurso() {
    console.log("Curso: " + this.nome)
    console.log("Professor: " + this.professor)
    console.log("Carga horária: " + this.cargaHoraria)
    console.log("Vagas: " + this.vagas)
    console.log("Alunos matriculados: " + this.alunosMatriculados)
    }

    matricularAluno() {
    if (this.alunosMatriculados < this.vagas) {
        this.alunosMatriculados++
        console.log("Matrícula realizada com sucesso!")
    } else {
        console.log("Não existem vagas disponíveis!")
        }
    }
    
    cancelarMatricula() {
    if (this.alunosMatriculados > 0) {
        this.alunosMatriculados--
        console.log("Matrícula cancelada com sucesso!")
    } else {
        console.log("Não existem alunos matriculados!")
        }
    }

    calcularVagasDisponiveis() {
    let disponiveis = this.vagas - this.alunosMatriculados

    console.log("Vagas disponíveis em " + this.nome + ": " + disponiveis)
    }
}

let curso1 = new Curso( "JavaScript", "Professor João", 40, 20, 0)
let curso2 = new Curso( "HTML e CSS", "Professora Maria", 60, 15, 0)
let curso3 = new Curso( "Python", "Professor Pedro", 80, 2, 0)

curso1.mostrarCurso()
curso2.mostrarCurso()
curso3.mostrarCurso()

curso1.matricularAluno()
curso1.matricularAluno()

curso2.matricularAluno()
curso2.matricularAluno()
curso2.matricularAluno()

curso3.matricularAluno()
curso3.matricularAluno()
curso3.matricularAluno()

curso2.cancelarMatricula()

curso1.calcularVagasDisponiveis()
curso2.calcularVagasDisponiveis()
curso3.calcularVagasDisponiveis()

curso1.mostrarCurso()
curso2.mostrarCurso()
curso3.mostrarCurso()
