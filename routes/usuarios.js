const bd = require("../connection");
const express = require("express");
const app = express.Router();

app.get("/", function(req, res){
    const select = "select * from usuarios";
    bd.query(select, function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send(results);
        }
    });
});

app.get("/:id", function(req, res){
    const select = "select * from usuarios where id = ?";
    bd.query(select, [req.params.id], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send(results);
        }
    });
});

app.delete("/del/:id", function(req, res){
    const del = "delete from usuarios where id = ?";
    bd.query(del, [req.params.id], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send("Registro apagado com sucesso!");
        }
    });
});

app.post("/insert", function(req, res){
    const insert = "insert INTO usuarios SET nome = ?, email = ?, senha = ?";
    const body = req.body;
    bd.query(insert, [body.nome, body.email, body.senha], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send("Usuario cadastrado com sucesso!");
        }
    });
});

app.put("/insert/:id", function(req, res){
    const update = "update usuarios SET nome=?, email=?, senha=? WHERE id=?";
    const body = req.body;    
    bd.query(update, [body.nome, body.email, body.senha, req.params.id], function(err, results){
        if(err){
            console.log(err);
        }else{
            res.send("Usuario atualizado com sucesso!");
        }
    });
});


module.exports = app;