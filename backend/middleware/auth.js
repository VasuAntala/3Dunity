// backend/middleware/auth.js
const jwt = require('jsonwebtoken');

const STATIC_ADMIN = {
  id: 'static-admin-01',
  email: '3dunity1@gmail.com',
  role: 'admin',
};

// Protect routes – verify JWT from Authorization header or cookie
exports.protect = async (req, res, next) => {
  let token;

  // 1. Check Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer')) {
    token = authHeader.split(' ')[1];
  }

  // 2. Fallback to cookie
  if (!token && req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, token missing' });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || '3dunity_super_secret_jwt_key_change_this_in_production'
    );

    // Verify token belongs to admin
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden – insufficient rights' });
    }

    req.admin = {
      id: decoded.id || STATIC_ADMIN.id,
      email: decoded.email || STATIC_ADMIN.email,
      role: decoded.role,
    };
    next();
  } catch (err) {
    res.status(401).json({ message: 'Not authorized, token invalid or expired' });
  }
};

// Authorize based on role
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      return res.status(403).json({ message: 'Forbidden – insufficient rights' });
    }
    next();
  };
};
