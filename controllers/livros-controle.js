const LivroDAO = require("../models/livro-dao");

const listarLivros = async (req, res) => {
  try {
    const livros = await LivroDAO.listar();

    res.json(livros);
  } catch (erro) {
    res.status(500).json({
      erro: erro.message,
    });
  }
};

const inserirLivro = async (req, res) => {
  try {
    const livro = await LivroDAO.inserir(req.body);

    res.status(201).json(livro);
  } catch (erro) {
    res.status(400).json({
      erro: erro.message,
    });
  }
};

const excluirLivro = async (req, res) => {
  try {
    const livro = await LivroDAO.excluir(req.params.id);

    res.json(livro);
  } catch (erro) {
    res.status(500).json({
      erro: erro.message,
    });
  }
};

module.exports = {
  listarLivros,
  inserirLivro,
  excluirLivro,
};
