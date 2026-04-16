import express from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// POST /api/admin/login - PIN-based login
router.post('/login', (req, res) => {
  const { pin } = req.body;
  const adminPin = process.env.ADMIN_PIN || '1234';
  
  if (pin !== adminPin) {
    return res.status(401).json({ error: 'Invalid PIN' });
  }
  
  const token = jwt.sign(
    { role: 'admin', loginAt: Date.now() },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  res.json({ token, expiresIn: '24h' });
});

// GET /api/admin/verify - Verify token
router.get('/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ valid: false });
  }
  
  try {
    const token = authHeader.split(' ')[1];
    jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true });
  } catch {
    res.status(401).json({ valid: false });
  }
});

export default router;
