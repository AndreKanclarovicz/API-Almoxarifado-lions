import movimentacaoModel from '../models/movimentacao.model.js';

async function cadastrar(movimentacao) {
    return await movimentacaoModel.create(movimentacao);
}

async function listar() {
    return await movimentacaoModel.find();
}

async function listarPorId(id) {
    return await movimentacaoModel.findById(id);
}

const movimentacaoRepository = {
    cadastrar,
    listar,
    listarPorId
};

export default movimentacaoRepository;