exports.validateUser = (req, res, next) => {
  const { name, email, password, address } = req.body;

  if (name && (name.length < 20 || name.length > 60)) {
    return res.status(400).json({ status: 'fail', message: 'Name must be between 20 and 60 characters' });
  }

  if (address && address.length > 400) {
    return res.status(400).json({ status: 'fail', message: 'Address must be max 400 characters' });
  }

  if (password) {
    if (password.length < 8 || password.length > 16) {
      return res.status(400).json({ status: 'fail', message: 'Password must be 8-16 characters' });
    }
    const hasUpper = /[A-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (!hasUpper || !hasSpecial) {
      return res.status(400).json({ status: 'fail', message: 'Password must include at least one uppercase letter and one special character' });
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    return res.status(400).json({ status: 'fail', message: 'Invalid email format' });
  }

  next();
};
