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

async function listarPorProduto(_produtoId) {
    return await movimentacaoModel.find({
        produtoId: _produtoId
    }).populate('produtoId', 'nome')
    .populate('usuarioId', 'nome')
};

const movimentacaoRepository = {
    cadastrar,
    listar,
    listarPorId,
    listarPorProduto
};


export default movimentacaoRepository;