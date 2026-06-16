const Livro = require("../models/Livro");

const listarLivros = async (req, res) => {
  try {
    const livros = await Livro.find();
    res.json(livros);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

const criarLivro = async (req, res) => {
  try {
    const livro = await Livro.create(req.body);
    res.status(201).json(livro);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

module.exports = {
  listarLivros,
  criarLivro,
};
