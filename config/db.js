const mysql = require("mysql2");

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306
});

db.getConnection((err, connection) => {

    if (err) {

        console.log("DATABASE CONNECTION ERROR:");
        console.log(err);

    } else {

        console.log("MySQL Connected");

        connection.release();
    }

});

module.exports = db;

