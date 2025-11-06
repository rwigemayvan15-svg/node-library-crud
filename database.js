
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // Change if needed
  password: '',          // Add your own MySQL password
  database: 'LIBRARY'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connected to LIBRARY database.');
});

module.exports = db;