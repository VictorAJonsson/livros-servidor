const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/livraria")
  .then(() => {
    console.log("MongoDB conectado!");
  })
  .catch((erro) => {
    console.error("Erro ao conectar:", erro);
  });

module.exports = mongoose;
