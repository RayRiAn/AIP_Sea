var Sea = require('../models/sea').Sea;

module.exports = async function(req, res, next) {
  res.locals.nav = [];
  try {
    var menu = await Sea.find(null, { _id: 0, title: 1, nick: 1 });
    if (menu.length) res.locals.nav = menu;
    next();
  } catch (err) {
    next(err);
  }
};
