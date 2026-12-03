var express = require('express');
var router = express.Router();

router.get('/', function (req, res) {
  res.render('index', { title: 'Home' });
});

router.get('/menu', function (req, res) {
  res.render('menu', { title: 'Menu' });
});

router.get('/about', function (req, res) {
  res.render('about', { title: 'About Us' });
});

router.get('/comments', function (req, res) {
  res.render('comments', { title: 'Customer Comments' });
});

module.exports = router;