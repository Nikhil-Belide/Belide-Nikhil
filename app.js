var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
require('dotenv').config();
var mongoose = require('mongoose');

var indexRouter = require('./app_server/routes/index');
var usersRouter = require('./app_server/routes/users');
var tasksApiRouter = require('./app_api/routes/tasks');

var app = express();

// view engine setup
app.set('views', path.join(__dirname,'app_server','views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/tasks', tasksApiRouter);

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
  res.render('error');
});

module.exports = app;

// Database connection (defer until after app export for testability)
var mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tasksdb';
mongoose
  .connect(mongoUri)
  .then(function () {
    console.log('MongoDB connected');
  })
  .catch(function (err) {
    console.error('MongoDB connection error:', err.message);
  });
