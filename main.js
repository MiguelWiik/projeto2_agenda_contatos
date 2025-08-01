const form = document.getElementById('form-agenda')
const recycleBin = document.querySelector('a')
let contadorTabela = 0
let criaLinha = ''

form.addEventListener('submit', function(e){
    e.preventDefault();
    adicionaLinha();
    atualizaTabela();

})

function adicionaLinha(){
    const nomeAgendaValor = document.getElementById('nome-agenda')
    const numeroAgendaValor = document.getElementById('numero-agenda')

    linha = `<tr id="${contadorTabela}">`
    linha += `<td>${nomeAgendaValor.value}</td>`
    linha += `<td>${numeroAgendaValor.value}</td>`
    linha += `<td><a href="#" id="${contadorTabela}"><img src="images/bin.png" alt="recycle bin"></a></td>`
    linha += `</tr>`
    criaLinha += linha

    nomeAgendaValor.value = ''
    numeroAgendaValor.value = ''

    contadorTabela++
}

function atualizaTabela(){
    const corpoTabela = document.querySelector('tfoot')
    corpoTabela.innerHTML = criaLinha
}
