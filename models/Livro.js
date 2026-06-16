const express = require("express");

const {
  listarLivros,
  inserirLivro,
  excluirLivro,
} = require("../controllers/livros-controle");

const router = express.Router();

router.get("/", listarLivros);

router.post("/", inserirLivro);

router.delete("/:id", excluirLivro);

module.exports = router;
