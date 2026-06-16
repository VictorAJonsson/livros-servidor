const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/livraria")
  .then(() => {
    console.log("MongoDB conectado!");
  })
  .catch((erro) => {
    console.error("Erro ao conectar:", erro);
  });

app.get("/", (req, res) => {
  res.send("API da Livraria funcionando!");
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});