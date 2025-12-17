const db = require("../database/database");

exports.getUser = (id) => {
  return new Promise((res, rej) => {
    const sql = "select * from user where id = ?";
    db.query(sql, [id], (err, result) => {
      if (err) rej(err);
      res(result[0]);
    });
  });
};
exports.store = ({ nom, prenom, sexe, age }) => {
  return new Promise((resolve, reject) => {
    const sql = "insert into user(nom,prenom,sexe,age) values (?,?,?,?)";
    db.query(sql, [nom, prenom, sexe, age], async (err, res) => {
      if (err) reject(err);
      const newUser = await exports.getUser(res.insertId);
      resolve(newUser);
    });
  });
};
