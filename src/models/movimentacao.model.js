import mongoose, { Types } from 'mongoose';

const movimentacaoSchema = new mongoose.Schema(
    { 
        produtoId: {
            type: Types.ObjectId,
            required: [true, 'Produto é obrigatório'],
            ref: 'Produto'
        },
        usuarioId: {
            type: Types.ObjectId,
            required: [true, 'Usuário é obrigatório'],
            ref: 'Usuario'
        },
        tipo: {
            type: String,
            enum: ['ENTRADA', 'SAIDA'],
            required: [true, 'Tipo de movimentação é obrigatório'],
            uppercase: true,
            trim: true
        },
        quantidade: {
            type: Number,
            required: [true, 'Quantidade é obrigatória'],
            min: 1
        }
    },
    {timestamps: true}
);

const Movimentacao = mongoose.model('Movimentacao', movimentacaoSchema);
export default Movimentacao;
