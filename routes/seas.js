var express = require('express');
var router = express.Router();
var Sea = require('../models/sea').Sea;
var checkAuth = require('../middlewares/checkAuth');
var createError = require('http-errors');

router.get('/:nick', checkAuth, async function(req, res, next) {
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
