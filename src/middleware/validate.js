// Use the model's validation function before running the controller.
function validate(check, partial = false) {
  return (req, res, next) => {
    const body = req.body;

    if (body === null || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        error: { status: 400, message: 'Body must be a JSON object' }
      });
    }

    const result = check(body, partial);

    if (result.errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: result.errors
        }
      });
    }

    req.validatedBody = result.data;
    next();
  };
}

module.exports = validate;
