const router = require('express').Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

const safeUser = user => ({ id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role });
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, phone, password, confirmPassword, role } = req.body;
    if (!name || !email || !phone || !password || !confirmPassword || !role) return res.status(400).json({ message: 'Please complete every field.' });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match.' });
    if (!['owner', 'driver'].includes(role)) return res.status(400).json({ message: 'Choose a valid role.' });
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'An account with this email already exists.' });
    const user = await User.create({ name, email, phone, password, role });
    req.session.user = safeUser(user); res.status(201).json({ message: 'Account created successfully.', user: req.session.user });
  } catch (err) { next(err); }
});
router.post('/login', async (req, res, next) => { try {
  const { email, password } = req.body;
  const user = await User.findOne({ email: (email || '').toLowerCase() });
  if (!user || !(await user.comparePassword(password || ''))) return res.status(401).json({ message: 'Invalid email or password.' });
  req.session.user = safeUser(user); res.json({ message: 'Welcome back!', user: req.session.user });
} catch (err) { next(err); } });
router.post('/logout', (req, res, next) => req.session.destroy(err => err ? next(err) : res.clearCookie('parkshare.sid').json({ message: 'Logged out successfully.' })));
router.get('/me', protect, (req, res) => res.json({ user: req.user }));
module.exports = router;
