const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const file = path.join(__dirname, '..', '..', 'data', 'courses.json');

// Run file operations one at a time so updates cannot overwrite each other.
let queue = Promise.resolve();

function withStorage(operation) {
  const result = queue.then(operation);
  queue = result.catch(() => {});
  return result;
}

async function readAll() {
  try {
    const text = await fs.readFile(file, 'utf8');
    const courses = JSON.parse(text);
    if (!Array.isArray(courses)) {
      throw new Error('Data file must contain an array');
    }
    return courses;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function writeAll(courses) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const temporary = file + '.tmp';
  await fs.writeFile(temporary, JSON.stringify(courses, null, 2) + '\n', 'utf8');
  await fs.rename(temporary, file);
}

async function list(level) {
  return withStorage(async () => {
    const courses = await readAll();
    if (level === undefined) return courses;
    if (typeof level !== 'string') return [];
    return courses.filter(course =>
      course.level.toLowerCase() === level.toLowerCase()
    );
  });
}

async function findById(id) {
  return withStorage(async () => {
    const courses = await readAll();
    return courses.find(course => course.id === id);
  });
}

async function create(data) {
  return withStorage(async () => {
    const courses = await readAll();
    const now = new Date().toISOString();
    const course = {
      id: randomUUID(),
      ...data,
      createdAt: now,
      updatedAt: now
    };

    courses.push(course);
    await writeAll(courses);
    return course;
  });
}

async function change(id, data, partial) {
  return withStorage(async () => {
    const courses = await readAll();
    const index = courses.findIndex(course => course.id === id);
    if (index === -1) return null;

    const old = courses[index];
    let course;

    if (partial) {
      course = { ...old, ...data };
    } else {
      course = { ...data };
    }

    course.id = old.id;
    course.createdAt = old.createdAt;
    course.updatedAt = new Date().toISOString();

    courses[index] = course;
    await writeAll(courses);
    return course;
  });
}

async function remove(id) {
  return withStorage(async () => {
    const courses = await readAll();
    const index = courses.findIndex(course => course.id === id);
    if (index === -1) return false;

    courses.splice(index, 1);
    await writeAll(courses);
    return true;
  });
}

// The model owns the rules. Only allowed course fields are copied.
function validate(body, partial = false) {
  const errors = [];
  const data = {};

  if (!partial || Object.hasOwn(body, 'title')) {
    if (!Object.hasOwn(body, 'title')) {
      errors.push('title is required');
    } else if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title must be a non-empty string');
    } else {
      data.title = body.title;
    }
  }

  if (!partial || Object.hasOwn(body, 'level')) {
    const levels = ['beginner', 'intermediate', 'advanced'];
    if (!Object.hasOwn(body, 'level')) {
      errors.push('level is required');
    } else if (!levels.includes(body.level)) {
      errors.push('level must be one of: beginner, intermediate, advanced');
    } else {
      data.level = body.level;
    }
  }

  if (Object.hasOwn(body, 'instructor')) {
    if (typeof body.instructor !== 'string') {
      errors.push('instructor must be a string');
    } else {
      data.instructor = body.instructor;
    }
  }

  if (Object.hasOwn(body, 'credits')) {
    if (!Number.isInteger(body.credits) || body.credits < 1 || body.credits > 10) {
      errors.push('credits must be an integer from 1 to 10');
    } else {
      data.credits = body.credits;
    }
  }

  return { data, errors };
}

module.exports = { list, findById, create, change, remove, validate };
