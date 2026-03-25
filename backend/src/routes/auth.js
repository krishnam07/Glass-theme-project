const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { authRequired } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

function buildUserResponse(userRow) {
  return {
    id: String(userRow._id),
    name: userRow.name,
    email: userRow.email,
    contactNumber: userRow.contactNumber,
  };
}

function createToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      name: user.name,
      email: user.email,
      contactNumber: user.contactNumber,
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

async function handleRegister(req, res) {
  const { name, contactNumber, email, password } = req.body || {};

  if (!name || !contactNumber || !password) {
    res.status(400).json({ error: 'Name, contact number and password are required' });
    return;
  }

  if (!/^\d{10}$/.test(String(contactNumber))) {
    res.status(400).json({ error: 'Contact number must be exactly 10 digits' });
    return;
  }

  if (String(password).length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters long' });
    return;
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
      name: name.trim(),
      contactNumber: String(contactNumber).trim(),
      email: email ? String(email).trim().toLowerCase() : undefined,
      passwordHash,
    });

    const user = buildUserResponse(createdUser);
    const token = createToken(user);

    res.status(201).json({ token, user });
  } catch (error) {
    if (error && error.code === 11000) {
      res.status(409).json({ error: 'Contact number or email is already registered' });
      return;
    }

    res.status(500).json({ error: 'Unable to register user' });
  }
}

async function handleLogin(req, res) {
  const { identifier, password } = req.body || {};

  if (!identifier || !password) {
    res.status(400).json({ error: 'Identifier and password are required' });
    return;
  }

  try {
    const normalized = String(identifier).trim();
    const normalizedEmail = normalized.toLowerCase();

    const userRow = await User.findOne({
      $or: [
        { contactNumber: normalized },
        { email: normalizedEmail },
        { name: new RegExp(`^${normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
      ],
    });

    if (!userRow) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const ok = await bcrypt.compare(password, userRow.passwordHash);
    if (!ok) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const user = buildUserResponse(userRow);
    const token = createToken(user);

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ error: 'Unable to login' });
  }
}

router.post('/register', handleRegister);
router.post('/login', handleLogin);

router.get('/profile', authRequired, async (req, res) => {
  try {
    const userRow = await User.findById(req.user.sub);

    if (!userRow) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json(buildUserResponse(userRow));
  } catch (error) {
    res.status(500).json({ error: 'Unable to load profile' });
  }
});

module.exports = {
  authRoutes: router,
  handleRegister,
  handleLogin,
};
