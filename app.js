var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
var session = require('express-session');
var MongoStore = require('connect-mongo').MongoStore;
if (!process.env.SESSION_SECRET) throw new Error('Укажите SESSION_SECRET перед запуском');
var mongoUrl = process.env.MONGODB_URI;
if (!mongoUrl) throw new Error('Укажите MONGODB_URI перед запуском');
mongoose.connect(mongoUrl, { autoIndex: false, autoCreate: false }).catch(function() {
  console.error('Не удалось подключиться к MongoDB. Проверьте MONGODB_URI и сервер.');
  process.exit(1);
});

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var seasRouter = require('./routes/seas');

var app = express();
mongoose.connection.once('open', function() {
  require('./models/user').User.createIndexes().catch(function() {
    console.error('Не удалось создать индекс пользователей');
  });
});

// view engine setup
app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET,
  cookie: { maxAge: 60 * 1000, httpOnly: true, sameSite: 'lax' },
  proxy: true,
  resave: true,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: mongoUrl })
}));

app.use(function(req, res, next) {
  req.session.counter = req.session.counter + 1 || 1;
  next();
});

app.use(function(req, res, next) { res.locals.user = null; next(); });
app.use(require('./middlewares/createMenu'));
app.use(require('./middlewares/createUser'));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/seas', seasRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', { title: 'AIP_Sea' });
});

module.exports = app;
