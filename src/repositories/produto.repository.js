import Produto from "../models/produto.model.js";

async function cadastrar(produto) {
    return await Produto.create(produto);
}

async function consultar() {
    return await Produto.find();
}

async function consultarPorId(id) {
    return await Produto.findById(id);
}

const ProdutoRepository = {
    cadastrar,
    consultar,
    consultarPorId
};
export default ProdutoRepository;