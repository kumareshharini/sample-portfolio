// Storage layer: MongoDB if MONGODB_URI is set, otherwise a local JSON file (data.json).
const fs = require('fs');
const path = require('path');


const SAMPLE = [
  {
    title: 'Student Management System',
    description: 'A web application to manage student details, roll numbers, courses and marks.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    liveUrl: '',
    repoUrl: ''
  },
  {
    title: 'Online Shopping Website',
    description: 'An online shopping website where users can browse products, view details and add items to their shopping cart.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    liveUrl: '',
    repoUrl: ''
  }
];


function fileStore() {
  const file = path.join(__dirname, 'data.json');
  const load = () => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8'))
    : { projects: SAMPLE.map((p, i) => ({ ...p, _id: 'p' + (i + 1), createdAt: new Date().toISOString() })), messages: [] };
  const save = d => fs.writeFileSync(file, JSON.stringify(d, null, 2));
  if (!fs.existsSync(file)) save(load());
  const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return {
    mode: 'local file (data.json)',
    async init() {},
    async listProjects() { return load().projects.slice().reverse(); },
    async createProject(p) {
      if (!p.title || !p.description) throw new Error('Title and description are required.');
      const d = load(), row = { ...p, _id: id(), createdAt: new Date().toISOString() };
      d.projects.push(row); save(d); return row;
    },
    async updateProject(i, p) {
      const d = load(), row = d.projects.find(x => x._id === i);
      if (!row) return null;
      Object.assign(row, p, { _id: i }); save(d); return row;
    },
    async deleteProject(i) { const d = load(); d.projects = d.projects.filter(x => x._id !== i); save(d); },
    async createMessage(m) { const d = load(); d.messages.push({ ...m, createdAt: new Date().toISOString() }); save(d); }
  };
}

function mongoStore() {
  const mongoose = require('mongoose');
  const Project = require('./models/Project');
  const Message = require('./models/Message');
  return {
    mode: 'MongoDB',
    init: () => mongoose.connect(process.env.MONGODB_URI),
    listProjects: () => Project.find().sort({ createdAt: -1 }),
    createProject: p => Project.create(p),
    updateProject: (i, p) => Project.findByIdAndUpdate(i, p, { new: true, runValidators: true }),
    deleteProject: i => Project.findByIdAndDelete(i),
    createMessage: m => Message.create(m)
  };
}

module.exports = process.env.MONGODB_URI ? mongoStore() : fileStore();
