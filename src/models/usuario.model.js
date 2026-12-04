import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: [true, 'Nome é obrigatório'],
            trim: true,
            minlength: [3, 'Nome deve ter no mínimo 3 caracteres'],
        },
        email: {
            type: String,
            required: [true, 'Email é obrigatório'],
            unique: true,
            trim: true,
            lowercase: true,
        },
        senhaHash: {
            type: String,
            required: [true, 'Senha é obrigatória'],
            //select: false,
        }
        },
    {
        timestamps: true
    }
);

const Usuario = mongoose.model('Usuario', usuarioSchema);
export default Usuario;