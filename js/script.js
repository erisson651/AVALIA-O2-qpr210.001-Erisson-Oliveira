// PEGANDO ELEMENTOS
const formCadastro = document.querySelector('#cadastro');
const divLista = document.querySelector('#cadastrar');

//ADICIONAR ARRAY
const cadastro = [];

// FUNÇÃO DA TAXA
const calcularTaxa = (total) => {
    if (total <= 3000) return 0;
    if (total <= 8000) return 0.05;
    if (total <= 12000) return 0.10;
    if (total <= 20000) return 0.15;
    return 0.20;
};

// SUBMIT
formCadastro.addEventListener('submit', (evt) => {
    evt.preventDefault();

    const dados = new FormData(formCadastro);

    const novoCadastro = {
        produto: dados.get('produto'),
        valor: Number(dados.get('valor')),
        quantidade: Number.parseInt(dados.get('quantidade'))
    };

    // LIMPA OS DADOS ANTERIORES
    cadastro.length = 0;

    cadastro.push(novoCadastro);

    listarCadastro();

    formCadastro.reset();
});

// LISTAR
const listarCadastro = () => {

    divLista.innerHTML = '';

    cadastro.forEach((elem, i) => {

        const total = elem.valor * elem.quantidade;
        const taxa = calcularTaxa(total);
        const imposto = total * taxa;
        const totalFinal = total + imposto;

        const taxaTexto = taxa === 0 ? "Isento" : `${(taxa * 100).toFixed(0)}%`;

        divLista.innerHTML += `
            <p>
                ${i + 1} -
                Produto: ${elem.produto} |
                Valor Unitário: R$ ${elem.valor.toFixed(2)} |
                Quantidade: ${elem.quantidade} |
                Subtotal: R$ ${total.toFixed(2)} |
                Taxa: ${taxaTexto} |
                Valor adicional: R$ ${imposto.toFixed(2)} |
                Total Final: R$ ${totalFinal.toFixed(2)}
            </p>
        `;
    });
};

