import { Router } from 'express';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { authenticate } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TODOS_FILE = join(__dirname, '..', 'data', 'todos.json');
const router = Router();

const readTodos = () => {
  try {
    return JSON.parse(readFileSync(TODOS_FILE, 'utf-8'));
  } catch {
    return [];
  }
};

const writeTodos = (todos) => {
  writeFileSync(TODOS_FILE, JSON.stringify(todos, null, 2));
};

router.use(authenticate);

router.get('/', (req, res) => {
  const todos = readTodos().filter((t) => t.userId === req.userId);
  res.json(todos);
});

router.post('/', (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Text is required' });
  }
  const todo = {
    id: crypto.randomUUID(),
    userId: req.userId,
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  const todos = readTodos();
  todos.push(todo);
  writeTodos(todos);
  res.status(201).json(todo);
});

router.put('/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex((t) => t.id === req.params.id && t.userId === req.userId);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });
  const { text, completed } = req.body;
  if (text !== undefined) todos[idx].text = text.trim();
  if (completed !== undefined) todos[idx].completed = completed;
  todos[idx].updatedAt = new Date().toISOString();
  writeTodos(todos);
  res.json(todos[idx]);
});

router.delete('/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex((t) => t.id === req.params.id && t.userId === req.userId);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });
  const [deleted] = todos.splice(idx, 1);
  writeTodos(todos);
  res.json(deleted);
});

export default router;
