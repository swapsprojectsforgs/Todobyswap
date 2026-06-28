import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { generateToken } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const USERS_FILE = join(__dirname, '..', 'data', 'users.json');
const router = Router();

const readUsers = () => {
  try {
    return JSON.parse(readFileSync(USERS_FILE, 'utf-8'));
  } catch {
    return [];
  }
};

const writeUsers = (users) => {
  writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

router.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: 'Password must be at least 4 characters' });
  }
  const users = readUsers();
  if (users.find((u) => u.username === username)) {
    return res.status(409).json({ error: 'Username already taken' });
  }
  const hashed = bcrypt.hashSync(password, 10);
  const user = { id: crypto.randomUUID(), username, password: hashed };
  users.push(user);
  writeUsers(users);
  const token = generateToken(user.id);
  res.status(201).json({ token, username: user.username });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  const users = readUsers();
  const user = users.find((u) => u.username === username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = generateToken(user.id);
  res.json({ token, username: user.username });
});

export default router;
