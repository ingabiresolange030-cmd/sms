const mysql = require("mysql2");

const conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "sms"
});


conn.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log(" MySQL Connected Successfully");
  }
});

module.exports = conn;