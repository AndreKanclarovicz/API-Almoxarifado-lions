import express from "express";

import tratarErro from "./middlewares/erro.middleware.js";
import { criarErro } from "./utils/criarErro.js";
import usuarioService from "./services/usuario.service.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("API is running...");
});

app.get("/teste-erro", (req, res) => {
    throw criarErro("Erro de teste", 400);
});

//rotas de usuario
app.post("/usuarios", async (req, res, next) => {
    try {
        const dados = req.body;

        const usuario = await usuarioService.criarUsuario(dados);

        res.status(201).json(usuario);
    } catch (error) {
        next(error);
    }
});

app.use(tratarErro);

export default app;