const Course = require('../models/courses.model');

function info(req, res) {
  res.status(200).json({
    data: {
      name: 'Mazhit Nurasyl',
      group: 'SE-2535',
      variant: 6,
      resource: 'courses',
      endpoints: [
        'GET /',
        'GET /api/courses',
        'GET /api/courses/:id',
        'POST /api/courses',
        'PUT /api/courses/:id',
        'PATCH /api/courses/:id',
        'DELETE /api/courses/:id'
      ]
    }
  });
}

async function list(req, res) {
  const courses = await Course.list(req.query.level);
  res.status(200).json({ count: courses.length, data: courses });
}

async function getOne(req, res) {
  const course = await Course.findById(req.params.id);
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' }
    });
  }
  res.status(200).json({ data: course });
}

async function create(req, res) {
  const course = await Course.create(req.validatedBody);
  res.set('Location', '/api/courses/' + course.id);
  res.status(201).json({ data: course });
}

async function change(req, res, partial) {
  const course = await Course.change(req.params.id, req.validatedBody, partial);
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' }
    });
  }
  res.status(200).json({ data: course });
}

async function replace(req, res) {
  await change(req, res, false);
}

async function update(req, res) {
  await change(req, res, true);
}

async function remove(req, res) {
  const found = await Course.remove(req.params.id);
  if (!found) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' }
    });
  }
  res.status(204).end();
}

module.exports = { info, list, getOne, create, replace, update, remove };
