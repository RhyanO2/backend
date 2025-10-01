const mysql = require("mysql2")
const connection = mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"12345",
        database:"tarefas_api"
    }

);

module.exports = connection;