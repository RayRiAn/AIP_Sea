var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для маршрутов, начинающихся с seas');
});

router.get('/:nick', function(req, res, next) {
  res.type('text').send(req.params.nick);
});

module.exports = router;
