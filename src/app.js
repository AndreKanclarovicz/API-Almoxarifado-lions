import express from "express";

import tratarErro from "./middlewares/erro.middleware.js";
import { criarErro } from "./utils/criarErro.js";
import usuarioService from "./services/usuario.service.js";
import authService from "./services/aut.service.js";
import autenticar from "./middlewares/autenticacao.middleware.js";
import ProdutoService from "./services/produto.service.js";
import movimentacaoService from "./services/movimentacao.service.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("API is running...");
});

app.get("/teste-erro", autenticar, (req, res) => {
    throw criarErro("Erro de teste", 400);
});

//rotas de usuario
app.post("/usuarios", async (req, res, next) => {
    try {
        const dados = req.body;

        const usuario = await usuarioService.criarUsuario(dados);

        res.status(201).json(usuario);
    } catch (error) {
        console.error(error);
        next(error);
    }
});

//rota de login
app.post ("/login", async (req, res, next) => {
    try {
        const dados = req.body;
        
        const resultado = await authService.login(dados.email, dados.senha);

        return res.status(200).json(resultado);
    } catch (error) {
        return next(error);
    }
});

//rotas de produtos
app.post("/produtos", autenticar, async (req, res, next) => {
    try {
        const dados = req.body;

        const produto = await ProdutoService.cadastrar(dados);
        return res.status(201).json(produto);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

//rotas de consultar produtos
app.get("/produtos", autenticar, async (req, res, next) => {
    try {
        const produtos = await ProdutoService.listar();
        return res.status(200).json(produtos);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

//rotas de movimentacao de produtos
app.post("/movimentacao", autenticar, async (req, res, next) => {
    try {
        const dados = req.body;
        const usuarioId = req.usuario.id;

        const movimentacao = await movimentacaoService.cadastrar(dados, usuarioId);
        return res.status(201).json(movimentacao);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

app.get("/movimentacao/produto/:id", autenticar, async (req, res, next) => {
    try {
        const id = req.params.id;

        const movimentacoes = await movimentacaoService.buscarMovimentacaoPorProduto(id);

        return res.status(200).json(movimentacoes);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

app.use(tratarErro);

export default app;
