import movimentacaoRepository from '../repositories/movimentacao.repository.js';
import produtoRepository from '../repositories/produto.repository.js';

import { criarErro } from '../utils/criarErro.js';

async function cadastrar(dados, _usuarioId) {
    const produto = await produtoRepository.consultarPorId(dados.produtoId);
    if (!produto) {
        throw criarErro('Produto não cadastrado', 404);
    }

    let novaQuantidade = produto.quantidade;

    if (dados.tipo === 'ENTRADA') {
        novaQuantidade = produto.quantidade + dados.quantidade;
    } else {
        novaQuantidade = produto.quantidade - dados.quantidade;
    }

    if (novaQuantidade < 0) {
        throw criarErro('Quantidade insuficiente em estoque', 400);
    }

const novaMovimentacao = {
    produtoId: dados.produtoId,
    usuarioId: _usuarioId,
    tipo: dados.tipo,
    quantidade: dados.quantidade
};

const movimentacao = await movimentacaoRepository.cadastrar(novaMovimentacao);

if (movimentacao) {
    //atualiza a quantidade do produto no estoque
    await produtoRepository.atualizarPorId(
        dados.produtoId,
        { quantidade: novaQuantidade }
    );
}
return movimentacao;
};

async function listar() {
    return await movimentacaoRepository.listar();
}

async function buscarMovimentacaoPorProduto(produtoId) {
    
    const movimentacoes = await movimentacaoRepository.listarPorProduto(produtoId);

    return movimentacoes;
}

const movimentacaoService = {
    cadastrar,
    listar,
    buscarMovimentacaoPorProduto
};

export default movimentacaoService;