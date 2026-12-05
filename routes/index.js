var express = require('express');
var router = express.Router();
var User = require('../models/user').User;

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = 'Hi!!!';
  res.render('index', { title: 'Моря', counter: req.session.counter });
});

router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход', error: null });
});

router.post('/logreg', async function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;
  if (typeof username !== 'string' || typeof password !== 'string' ||
      !username.trim() || !password || username.length > 100 || password.length > 1024) {
    return res.status(400).render('logreg', { title: 'Вход', error: 'Введите имя и пароль допустимой длины' });
  }
  try {
    var users = await User.find({ username: username });
    var user;
    if (!users.length) {
      user = new User({ username: username, password: password });
      await user.save();
    } else {
      user = users[0];
      if (!user.checkPassword(password)) return res.render('logreg', { title: 'Вход', error: 'Пароль неверный' });
    }
    // Новый идентификатор сессии после входа защищает от фиксации сессии.
    var counter = req.session.counter;
    req.session.regenerate(function(err) {
      if (err) return next(err);
      req.session.counter = counter;
      req.session.user_id = user._id;
      req.session.save(function(err) {
        if (err) return next(err);
        res.redirect('/');
      });
    });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', function(req, res, next) {
  req.session.destroy(function(err) {
    if (err) return next(err);
    res.locals.user = null;
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;
