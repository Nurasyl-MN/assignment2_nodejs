const express = require('express');
const controller = require('../controllers/courses.controller');
const Course = require('../models/courses.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router({ caseSensitive: true, strict: true });

const fullBody = validate(Course.validate);
const partialBody = validate(Course.validate, true);

const collection405 = methodNotAllowed('GET, POST');
const item405 = methodNotAllowed('GET, PUT, PATCH, DELETE');

router.route('/')
  .head(collection405)
  .get(controller.list)
  .post(fullBody, controller.create)
  .all(collection405);

router.route('/:id')
  .head(item405)
  .get(controller.getOne)
  .put(fullBody, controller.replace)
  .patch(partialBody, controller.update)
  .delete(controller.remove)
  .all(item405);

module.exports = router;
