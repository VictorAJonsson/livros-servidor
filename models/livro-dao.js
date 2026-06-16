const Livro = require("./livro-schema");

const listar = async () => {
  return await Livro.find();
};

const inserir = async (dados) => {
  return await Livro.create(dados);
};

const excluir = async (id) => {
  return await Livro.findByIdAndDelete(id);
};

module.exports = {
  listar,
  inserir,
  excluir,
};
