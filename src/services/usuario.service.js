import usuarioRepository from "../repositories/usuario.repository.js";
import { hashPassword } from "../utils/hash-password.js";

async function criarUsuario(dadosDoUsuario) {

    const senhaCriptografada = hashPassword(dadosDoUsuario.senha);

    const novoDoUsuario = {
        nome: dadosDoUsuario.nome,
        email: dadosDoUsuario.email,
        senhaHash: senhaCriptografada
    }
    return await usuarioRepository.criar(novoDoUsuario);
}

const usuarioService = {
    criarUsuario
};

export default usuarioService;