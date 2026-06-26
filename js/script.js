//PEGANDO ELEMENTOS DOM
const formCadastro = document.querySelector('#cadastro')
const divLista = document.querySelector('#cadastrar')

//CRIANDO ARRAY pessoas
const cadastro = []

///CAPTURAR O EVENTO submit DO FORMULÁRIO
formCadastro.addEventListener('submit', (evt) => {
    //INTERROMPER O EFEITO PADRÃO DE SUBMETER  OS DADOS DO FORMULÁRIO
    evt.preventDefault()

    //CRIAR UM OBJETO FORMULÁRIO
    const dadosFormCadastro = new FormData(formCadastro)

    //CRIANDO OBJ LITERAL
    const cadastro = {
        nome: formCadastro.get('produto'),
        idade: formCadastro.get('valor'),
        renda: formCadastro.get('quantidade')
    }
    //CHAMANDO A FUNÇÃO addCadastro E PASSANDO O OBJ LITERAL cadastro
    addCadastro(cadastro)
})

//LIMPAR O FORMULÁRIO
formCadastro.reset

//CRIANDO A FUNÇÃO ADICIONAR PESSOAS
const addPessoa = (objCadastro) => {
    //ADICIONAR O OBJETO LITERAL NO ARRAY PESSOAS
    cadastro.push(objCadastro)

    //APÓS ADICIONAR O OBJETO NO ARRAY CHAMA A FUNÇÃO listPessoas
    listcadastro()

}

//FUNÇÃO PARA LISTAR PESSOAS DO ARRAY
const listcadastro = () => {

    //LIMPANDO DIV LISTA
    divLista.innerHTML = ''
    //PECORRER ARRAY pessoas COM O foreach
    cadastro.forEach((elem, i) => {
        divLista .innerHTML += `${i} - ${elem.produto} 
        - ${elem.valor}, ${parseFloat(elem.quantidade).toFixed('.',',')} - ${calcDesconto(elem)}<br>`
    })
}




