const express = require("express");
const app = express();
const cors = require("cors");
const body = require("body-parser");
const tarefasRoutes = require("./routes/tarefas");
const usuariosRoutes = require("./routes/usuarios");

app.use(cors());
app.use(body.json());

app.use('/tarefas', tarefasRoutes);
app.use('/usuarios', usuariosRoutes);

app.listen(8080, function(){
    console.log("Servidor rodando na porta 8080!");
});