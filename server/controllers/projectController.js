import Project from '../models/Project.js';

export async function getProjects(req, res) {
  try {
    const filter =
      req.query.category && req.query.category !== 'All'
        ? { category: req.query.category }
        : {};
    const projects = await Project.find(filter).sort({ order: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load projects', error: err.message });
  }
}

export async function createProject(req, res) {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function deleteProject(req, res) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
