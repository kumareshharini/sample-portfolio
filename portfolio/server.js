require('dotenv').config();
const express = require('express');
const path = require('path');
const store = require('./store');

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));

const ADMIN_KEY = process.env.ADMIN_KEY || (process.env.MONGODB_URI ? '' : 'local-dev');
const admin = (req, res, next) =>
  ADMIN_KEY && req.get('x-admin-key') === ADMIN_KEY
    ? next() : res.status(401).json({ error: 'Admin key missing or wrong.' });
const wrap = fn => (req, res) => fn(req, res).catch(e => res.status(400).json({ error: e.message }));

app.get('/api/projects', wrap(async (_req, res) => res.json(await store.listProjects())));
app.post('/api/projects', admin, wrap(async (req, res) => res.status(201).json(await store.createProject(req.body))));
app.put('/api/projects/:id', admin, wrap(async (req, res) => {
  const p = await store.updateProject(req.params.id, req.body);
  p ? res.json(p) : res.status(404).json({ error: 'Project not found.' });
}));
app.delete('/api/projects/:id', admin, wrap(async (req, res) => { await store.deleteProject(req.params.id); res.status(204).end(); }));

app.post('/api/contact', wrap(async (req, res) => {
  const { name, email, body } = req.body || {};
  if (!name || !/^\S+@\S+\.\S+$/.test(email || '') || !body)
    return res.status(400).json({ error: 'Enter your name, a valid email and a message.' });
  await store.createMessage({ name, email, body });
  res.status(201).json({ ok: true });
}));

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found.' }));

const port = process.env.PORT || 3000;
store.init()
  .then(() => app.listen(port, () => console.log(`Portfolio running at http://localhost:${port}  (storage: ${store.mode})`)))
  .catch(e => { console.error('Storage setup failed:', e.message); process.exit(1); });
