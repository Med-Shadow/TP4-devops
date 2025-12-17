const mysql = require('mysql2');
const db = mysql.createConnection({
  host: "127.0.0.1",
  port: "3306",
  user: "Med",
  password: "9804",
  database: "nodebd",
});


db.connect(err => {
    if (err) console.log("un ereur dans le serveur web");
    console.log('database connected !')
})

module.exports = db;