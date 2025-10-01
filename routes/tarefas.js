const bd = require("../connection");
const express = require("express");
const app = express.Router();

app.get("/", function(req, res){
    const select = "select * from tarefas";
    bd.query(select, function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send(results);
        }
    });
});

app.get("/usuario", function(req,res){
    const select = `SELECT tarefas.*, usuarios.nome
     from tarefas
      LEFT JOIN usuarios ON tarefas.usuario_id = usuarios.id
      `;
    bd.query(select,function(err,results){
        if(err){
            console.log(err);
        }else{
            res.send(results);
        }
    });
})

app.get("/:id", function(req, res){
    const select = "select * from tarefas where id = ?";
    bd.query(select, [req.params.id], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send(results);
        }
    });
});

app.delete("/del/:id", function(req, res){
    const del = "delete from tarefas where id = ?";
    bd.query(del, [req.params.id], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send("Registro apagado com sucesso!");
        }
    });
});

app.post("/insert", function(req, res){
    const insert = "insert INTO tarefas SET usuario_id = ?, titulo = ?, descricao = ?, status_tarefa=?, prazo=?";
    const body = req.body;
    bd.query(insert, [body.usuario_id, body.titulo, body.descricao, body.status_tarefa, body.prazo], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send("Tarefa cadastrado com sucesso!");
        }
    });
});


app.put("/insert/:id", function(req, res){
    const update = "update tarefas SET usuario_id = ?, titulo = ?, descricao = ?, status_tarefa=?, prazo=? WHERE id=?";
    const body = req.body;    
    bd.query(update, [body.usuario_id, body.titulo, body.descricao, body.status_tarefa, body.prazo, req.params.id], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send("Usuario atualizado com sucesso!");
        }
    });
});


module.exports = app;