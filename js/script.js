import { calcValor } from './scripts_calculo.js'

//PEGANDO ELEMENTOS
const formCadastro = document.querySelector('#cadastro')
const divLista = document.querySelector('#cadastrar')

//ARRAY
const cadastro = []

//EVENTO SUBMIT
formCadastro.addEventListener('submit', (evt) => {

    evt.preventDefault()

    const dados = new FormData(formCadastro)

    const novoCadastro = {
        produto: dados.get('produto'),
        valor: parseFloat(dados.get('valor')),
        quantidade: parseInt(dados.get('quantidade'))
    }

    addCadastro(novoCadastro)

    formCadastro.reset()

})

//ADICIONAR
const addCadastro = (objCadastro) => {

    cadastro.push(objCadastro)

    listarCadastro()

}

//LISTAR
const listarCadastro = () => {

    divLista.innerHTML = ''

    cadastro.forEach((elem, i) => {

        divLista.innerHTML += `
        <p>
        ${i + 1} -
        Produto: ${elem.produto} |
        Valor: R$ ${elem.valor.toFixed(2)} |
        Quantidade: ${elem.quantidade} |
        Desconto: R$ ${calcValor(elem)}
        </p>
        `

    })

}