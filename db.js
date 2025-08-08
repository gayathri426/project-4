const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // 👉 replace with your MySQL username
  password: '@Mysql123', // 👉 replace with your MySQL password
  database: 'testdb'    // 👉 replace with your database name
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL as id ' + connection.threadId);
});

module.exports = connection;
