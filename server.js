const express = require("express");
const cors = require("cors");

require("./models/conexao");

const livrosRoutes = require("./routes/livros");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/livros", livrosRoutes);

app.get("/", (req, res) => {
  res.send("API da Livraria funcionando!");
});

app.listen(3030, () => {
  console.log("Servidor rodando na porta 3030");
});
