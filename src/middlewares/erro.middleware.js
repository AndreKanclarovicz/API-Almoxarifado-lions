function tratarErro(error, req, res, next) {
    res.status(error.status || 500).json({ mensagem: error.message });
}

export default tratarErro;