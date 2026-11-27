// backend/controllers/authController.js
const jwt = require('jsonwebtoken');

const STATIC_ADMIN = {
  id: 'static-admin-01',
  email: '3duniti1@gmail.com',
  password: '3DUnity@1',
  role: 'admin',
};

// @desc   Login admin (static credentials)
// @route  POST /api/auth/login
// @access Public
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (
      !email ||
      !password ||
      email.trim().toLowerCase() !== STATIC_ADMIN.email.toLowerCase() ||
      password !== STATIC_ADMIN.password
    ) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: STATIC_ADMIN.id, email: STATIC_ADMIN.email, role: STATIC_ADMIN.role },
      process.env.JWT_SECRET || '3dunity_super_secret_jwt_key_change_this_in_production',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      token,
      admin: { id: STATIC_ADMIN.id, email: STATIC_ADMIN.email, role: STATIC_ADMIN.role },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc   Get current admin info
// @route  GET /api/auth/me
// @access Private
exports.getMe = async (req, res) => {
  if (!req.admin) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  res.json({
    admin: { id: req.admin.id, email: req.admin.email, role: req.admin.role },
  });
};

// @desc   Logout admin (clear cookie)
// @route  POST /api/auth/logout
// @access Private
exports.logout = async (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
};

// Kept for backward compatibility if called
exports.register = async (req, res) => {
  res.status(400).json({ message: 'Registration disabled. Static admin authentication is in use.' });
};
