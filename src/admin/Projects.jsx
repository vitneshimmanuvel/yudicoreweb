import { useState } from 'react'
import AdminLayout from './AdminLayout'
import { Plus, Edit, Trash2, Eye, EyeOff, X, Upload } from 'lucide-react'

const initialProjects = [
  { id: 1, title: 'Smart Factory IoT Platform', category: 'IoT', client: 'Leading Automotive OEM', status: 'published', featured: true },
  { id: 2, title: 'Vehicle Telematics System', category: 'Embedded', client: 'Fleet Management Company', status: 'published', featured: true },
  { id: 3, title: 'Edge AI Quality Inspector', category: 'AI', client: 'Electronics Manufacturer', status: 'published', featured: true },
  { id: 4, title: 'Agricultural Drone Platform', category: 'Drone', client: 'AgriTech Startup', status: 'published', featured: true },
  { id: 5, title: 'Multi-Camera Surveillance', category: 'Camera', client: 'Smart City Project', status: 'published', featured: false },
  { id: 6, title: 'Cold Chain Monitoring System', category: 'IoT', client: 'Pharma Logistics', status: 'draft', featured: false },
  { id: 7, title: 'Defence Communication Module', category: 'Embedded', client: 'Defence Establishment', status: 'published', featured: false },
  { id: 8, title: 'Wearable Health Monitor', category: 'AI', client: 'Healthcare Startup', status: 'draft', featured: false },
]

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects)
  const [showModal, setShowModal] = useState(false)
  const [editProject, setEditProject] = useState(null)

  const togglePublish = (id) => {
    setProjects(projects.map(p => p.id === id ? { ...p, status: p.status === 'published' ? 'draft' : 'published' } : p))
  }

  const handleAdd = () => {
    setEditProject({ id: Date.now(), title: '', category: 'IoT', client: '', status: 'draft', featured: false })
    setShowModal(true)
  }

  const handleEdit = (project) => {
    setEditProject({ ...project })
    setShowModal(true)
  }

  const handleSave = () => {
    if (projects.find(p => p.id === editProject.id)) {
      setProjects(projects.map(p => p.id === editProject.id ? editProject : p))
    } else {
      setProjects([editProject, ...projects])
    }
    setShowModal(false)
  }

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id))
  }

  return (
    <AdminLayout title="Project Management" subtitle="Manage portfolio projects and case studies.">
      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h3>Projects ({projects.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={handleAdd}>
            <Plus size={16} /> Add Project
          </button>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Client</th>
              <th>Featured</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id}>
                <td style={{ fontWeight: '500' }}>{project.title}</td>
                <td><span className="badge badge-primary">{project.category}</span></td>
                <td>{project.client}</td>
                <td>{project.featured ? '⭐ Yes' : 'No'}</td>
                <td>
                  <span className={`status-badge status-${project.status === 'published' ? 'active' : 'draft'}`}>
                    {project.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button
                      className="btn-icon"
                      style={{ color: project.status === 'published' ? 'var(--color-success)' : 'var(--color-text-muted)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                      onClick={() => togglePublish(project.id)}
                      title={project.status === 'published' ? 'Unpublish' : 'Publish'}
                    >
                      {project.status === 'published' ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button className="btn-icon" style={{ color: 'var(--color-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} onClick={() => handleEdit(project)}>
                      <Edit size={14} />
                    </button>
                    <button className="btn-icon" style={{ color: 'var(--color-danger)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} onClick={() => handleDelete(project.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Project Modal */}
      {showModal && editProject && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editProject.title ? 'Edit Project' : 'Add Project'}</h3>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Project Title *</label>
                <input type="text" value={editProject.title} onChange={e => setEditProject({ ...editProject, title: e.target.value })} placeholder="Project name" />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Category</label>
                  <select value={editProject.category} onChange={e => setEditProject({ ...editProject, category: e.target.value })}>
                    <option>IoT</option>
                    <option>Embedded</option>
                    <option>AI</option>
                    <option>Drone</option>
                    <option>Camera</option>
                    <option>Hardware</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Client</label>
                  <input type="text" value={editProject.client} onChange={e => setEditProject({ ...editProject, client: e.target.value })} placeholder="Client name" />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows={4} placeholder="Project description..."></textarea>
              </div>
              <div className="form-group">
                <label>Project Images / Videos</label>
                <div style={{ border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-md)', padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  <Upload size={24} style={{ marginBottom: '0.5rem' }} />
                  <p style={{ fontSize: '0.875rem' }}>Upload images and videos</p>
                </div>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Status</label>
                  <select value={editProject.status} onChange={e => setEditProject({ ...editProject, status: e.target.value })}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" checked={editProject.featured} onChange={e => setEditProject({ ...editProject, featured: e.target.checked })} style={{ width: 'auto' }} />
                    Featured Project
                  </label>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleSave}>Save Project</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
