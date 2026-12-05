var express = require('express');
var router = express.Router();
var Sea = require('../models/sea').Sea;
var createError = require('http-errors');

router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для маршрутов, начинающихся с seas');
});

router.get('/:nick', async function(req, res, next) {
  try {
    var seas = await Sea.find({ nick: req.params.nick });
    if (!seas.length) return next(createError(404, 'Такое море не найдено'));
    var sea = seas[0];
    res.render('sea', { title: sea.title, picture: sea.avatar, desc: sea.desc });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
