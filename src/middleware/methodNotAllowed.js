function methodNotAllowed(allowed) {
  return (req, res) => {
    res.set('Allow', allowed);
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' }
    });
  };
}

module.exports = methodNotAllowed;
