const express = require('express');
const coursesRouter = require('./routes/courses.routes');
const controller = require('./controllers/courses.controller');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.enable('case sensitive routing');
app.enable('strict routing');

app.use(requestId);
app.use(logger);
app.use(express.json({ strict: false }));

const root405 = methodNotAllowed('GET');

app.route('/')
  .head(root405)
  .get(controller.info)
  .all(root405);

app.use('/api/courses', coursesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
