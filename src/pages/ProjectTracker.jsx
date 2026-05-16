import React, { useState, useEffect } from 'react';
import { Plus, GitBranch, ExternalLink, Trash2 } from 'lucide-react';

const ProjectTracker = () => {
  const [projects, setProjects] = useState(() => {
    return JSON.parse(localStorage.getItem('career_sprint_projects') || '[]');
  });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    githubLink: '',
    demoLink: '',
    status: 'In Progress'
  });

  useEffect(() => {
    localStorage.setItem('career_sprint_projects', JSON.stringify(projects));
  }, [projects]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const newProject = {
      id: Date.now().toString(),
      ...formData
    };

    setProjects([newProject, ...projects]);
    setFormData({
      title: '',
      description: '',
      githubLink: '',
      demoLink: '',
      status: 'In Progress'
    });
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-success';
      case 'In Progress': return 'badge-primary';
      case 'Planning': return 'badge-warning';
      default: return 'badge-primary';
    }
  };

  return (
    <div>
      <div className="flex-between mb-6">
        <div>
          <h1 className="page-title">Project Portfolio</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Manage and showcase your technical projects</p>
        </div>
        <div className="badge badge-primary" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
          {projects.length} Projects
        </div>
      </div>

      <div className="card mb-8">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Add New Project</h2>
        <form onSubmit={handleAdd}>
          <div className="grid-cards" style={{ gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="title">Project Title *</label>
              <input 
                type="text" 
                id="title"
                className="form-control" 
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="E-commerce Platform"
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="status">Status</label>
              <select 
                id="status"
                className="form-control"
                value={formData.status}
                onChange={handleInputChange}
              >
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea 
              id="description"
              className="form-control" 
              value={formData.description}
              onChange={handleInputChange}
              rows="2"
              placeholder="Brief overview of the project and technologies used..."
            ></textarea>
          </div>

          <div className="grid-cards" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="githubLink">GitHub Link</label>
              <input 
                type="url" 
                id="githubLink"
                className="form-control" 
                value={formData.githubLink}
                onChange={handleInputChange}
                placeholder="https://github.com/username/project"
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" htmlFor="demoLink">Live Demo Link</label>
              <input 
                type="url" 
                id="demoLink"
                className="form-control" 
                value={formData.demoLink}
                onChange={handleInputChange}
                placeholder="https://my-project.vercel.app"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            <Plus size={18} /> Add Project
          </button>
        </form>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {projects.length === 0 ? (
          <div className="text-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
            No projects added yet. Add your first project above.
          </div>
        ) : (
          projects.map(project => (
            <div key={project.id} className="card" style={{ position: 'relative' }}>
              <button 
                onClick={() => deleteProject(project.id)}
                style={{ 
                  position: 'absolute', 
                  top: '1.5rem', 
                  right: '1.5rem', 
                  background: 'transparent', 
                  border: 'none', 
                  color: 'var(--text-muted)', 
                  cursor: 'pointer' 
                }}
                title="Delete project"
              >
                <Trash2 size={18} />
              </button>
              
              <div className="flex-between mb-2" style={{ paddingRight: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{project.title}</h3>
                <span className={`badge ${getStatusBadgeClass(project.status)}`}>
                  {project.status}
                </span>
              </div>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                {project.description || 'No description provided.'}
              </p>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.5rem 0.75rem' }}>
                    <GitBranch size={16} /> GitHub
                  </a>
                )}
                {project.demoLink && (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '0.75rem', padding: '0.5rem 0.75rem' }}>
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectTracker;
