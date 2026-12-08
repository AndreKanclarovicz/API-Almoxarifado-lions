import jwt from "jsonwebtoken";

import { criarErro } from "../utils/criarErro.js";
import { compareHashedPassword } from "../utils/hash-password.js";

import UsuarioRepository from "../repositories/usuario.repository.js";

function gerarToken(usuario) {

    if (!process.env.JWT_SECRET) {
        throw criarErro("Secret da API não configurada", 500);
    }

    const dadosDoToken = {
        id: usuario._id.toString(),
        email: usuario.email
    };

    const opcoesDoToken = {
        expiresIn: "30m"
    };

    const token = jwt.sign(
        dadosDoToken,
        process.env.JWT_SECRET,
        opcoesDoToken
    );

    return token;
}

async function login (email, senha) {
    const usuario = await UsuarioRepository.buscaPorEmail(email);

    if (!usuario) {
        throw criarErro("Email ou senha incorretos", 401);
    }

    const senhaCorreta = await compareHashedPassword(senha, usuario.senhaHash);

    if (!senhaCorreta) {
        throw criarErro("Email ou senha incorretos", 401);
    }

    return {
        token: gerarToken(usuario),
    }
}

const authService = {
    login
};

export default authService;
