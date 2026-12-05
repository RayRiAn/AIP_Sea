var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = 'Hi!!!';
  res.render('index', { title: 'Моря', counter: req.session.counter });
});

router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход' });
});

router.post('/logreg', function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;
  // Проверяем передачу полей, не записывая пароль в журнал.
  res.type('text').send(typeof username === 'string' && typeof password === 'string'
    ? 'Имя и пароль получены' : 'Заполните поля формы');
});

module.exports = router;
