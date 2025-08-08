var express = require('express');
var router = express.Router();
var db = require('../db');   // importing db connection

/* GET users listing. */
router.get('/', function(req, res, next) {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database query error');
    }
    res.json(results);   // send query results as JSON
  });
});

module.exports = router;
