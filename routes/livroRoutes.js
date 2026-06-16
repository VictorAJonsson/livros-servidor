const express = require("express");

const { listarLivros, criarLivro } = require("../controllers/livroController");

const router = express.Router();

router.get("/", listarLivros);
router.post("/", criarLivro);

module.exports = router;
