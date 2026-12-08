import ProdutoRepository from "../repositories/produto.repository.js";

async function cadastrar(produto) {
    const novoProduto = {
        nome: produto.nome,
        preco: produto.preco
    };

    return await ProdutoRepository.cadastrar(novoProduto);
}

async function listar() {
    return await ProdutoRepository.consultar();
}

const ProdutoService = {
    cadastrar,
    listar
};
export default ProdutoService;