import mongoose from 'mongoose';

const produtoSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: [true, 'Nome é obrigatório'],
            trim: true,
        },
        preco: {
            type: Number,
            required: [true, 'Preço é obrigatório'],
            min: 0
        },
        quantidade: {
            type: Number,
            required: [true, 'Quantidade é obrigatória'],
            default: 0,
            min: 0
        }
    },
    {timestamps: true}
);

const Produto = mongoose.model('Produto', produtoSchema);
export default Produto;