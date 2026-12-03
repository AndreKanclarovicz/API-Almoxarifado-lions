import Usuario from '../models/usuario.model.js';

async function criar(dadosDoUsuario) {
    return await Usuario.create(dadosDoUsuario);
}

async function buscaPorId(id) {
    return await Usuario.findById(id)
}

//funcção para ser utilizada no login
async function buscaPorEmail(email) {
    const query = await Usuario.findOne({ email: email.trim().toLowerCase() });

    return query.isSelected("+senhaHash");
}

const UsuarioRepository = {
    criar,
    buscaPorId,
    buscaPorEmail
}

export default UsuarioRepository;