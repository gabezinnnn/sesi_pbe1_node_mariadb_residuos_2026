const mysql = require('mysql2')
require('dotenv').config()

const sql = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'gestao_residuos'
}).promise()

sql.connect((err) => {
    if (err) throw err;
    console.log("Conectado à base de dados!");
});

module.exports = sql