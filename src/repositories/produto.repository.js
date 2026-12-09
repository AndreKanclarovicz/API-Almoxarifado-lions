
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

async function atualizarPorId(id, dados) {
    return await Produto.findByIdAndUpdate(id, dados, { new: true, runvalidators: true });
}

const produtoRepository = {
    cadastrar,
    consultar,
    consultarPorId,
    atualizarPorId
};
export default produtoRepository;