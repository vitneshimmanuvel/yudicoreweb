import { useState } from 'react'
import AdminLayout from './AdminLayout'
import { Plus, Edit, Trash2, Eye, Image, FileText, X, Upload } from 'lucide-react'

const initialBlogs = [
  { id: 1, title: 'Introduction to Edge AI in Manufacturing', category: 'AI', status: 'published', date: '2025-06-08', author: 'Sneha Patel' },
  { id: 2, title: 'IoT Security Best Practices for 2025', category: 'IoT', status: 'published', date: '2025-06-05', author: 'Arun Mehta' },
  { id: 3, title: 'How Drones Are Transforming Agriculture', category: 'Drones', status: 'draft', date: '2025-06-03', author: 'Priya Sharma' },
  { id: 4, title: 'Choosing the Right RTOS for Your Project', category: 'Embedded', status: 'published', date: '2025-05-28', author: 'Arun Mehta' },
  { id: 5, title: 'Computer Vision in Quality Inspection', category: 'AI', status: 'draft', date: '2025-05-20', author: 'Sneha Patel' },
]

export default function Content() {
  const [blogs, setBlogs] = useState(initialBlogs)
  const [showModal, setShowModal] = useState(false)
  const [editBlog, setEditBlog] = useState(null)
  const [activeTab, setActiveTab] = useState('blogs')

  const handleAdd = () => {
    setEditBlog({ id: Date.now(), title: '', category: 'IoT', status: 'draft', date: new Date().toISOString().split('T')[0], author: 'Admin' })
    setShowModal(true)
  }

  const handleEdit = (blog) => {
    setEditBlog({ ...blog })
    setShowModal(true)
  }

  const handleSave = () => {
    if (blogs.find(b => b.id === editBlog.id)) {
      setBlogs(blogs.map(b => b.id === editBlog.id ? editBlog : b))
    } else {
      setBlogs([editBlog, ...blogs])
    }
    setShowModal(false)
  }

  const handleDelete = (id) => {
    setBlogs(blogs.filter(b => b.id !== id))
  }

  return (
    <AdminLayout title="Content Management" subtitle="Manage blogs, images, videos and documents.">
      {/* Tabs */}
      <div className="tabs">
        {['blogs', 'media', 'documents'].map(tab => (
          <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab === 'blogs' && <><FileText size={16} style={{ marginRight: '0.35rem' }} /> Blogs</>}
            {tab === 'media' && <><Image size={16} style={{ marginRight: '0.35rem' }} /> Media Gallery</>}
            {tab === 'documents' && <><FileText size={16} style={{ marginRight: '0.35rem' }} /> Documents</>}
          </button>
        ))}
      </div>

      {activeTab === 'blogs' && (
        <>
          <div className="admin-table-wrapper">
            <div className="admin-table-header">
              <h3>Blog Posts ({blogs.length})</h3>
              <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                <Plus size={16} /> Add Blog
              </button>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map(blog => (
                  <tr key={blog.id}>
                    <td style={{ fontWeight: '500', maxWidth: '300px' }}>{blog.title}</td>
                    <td><span className="badge badge-primary">{blog.category}</span></td>
                    <td>{blog.author}</td>
                    <td><span className={`status-badge status-${blog.status === 'published' ? 'active' : 'draft'}`}>{blog.status}</span></td>
                    <td style={{ color: 'var(--color-text-muted)' }}>{blog.date}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <button className="btn-icon" style={{ color: 'var(--color-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} onClick={() => handleEdit(blog)}>
                          <Edit size={14} />
                        </button>
                        <button className="btn-icon" style={{ color: 'var(--color-danger)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} onClick={() => handleDelete(blog.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'media' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3>Media Gallery</h3>
            <button className="btn btn-primary btn-sm"><Upload size={16} /> Upload Media</button>
          </div>
          <div className="grid grid-4">
            {['IoT Gateway Photo', 'Team Photo', 'Factory Floor', 'Drone Demo', 'PCB Closeup', 'Office Space', 'Product Launch', 'Conference Talk'].map((name, i) => (
              <div key={i} className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ height: '140px', background: 'var(--color-bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
                  <Image size={32} />
                </div>
                <div style={{ padding: '0.75rem' }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: '500' }}>{name}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>JPG · 1.2 MB</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3>Documents & Brochures</h3>
            <button className="btn btn-primary btn-sm"><Upload size={16} /> Upload Document</button>
          </div>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Document Name</th>
                  <th>Type</th>
                  <th>Size</th>
                  <th>Uploaded</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'YudiCore Company Brochure', type: 'PDF', size: '4.2 MB', date: '2025-06-01' },
                  { name: 'IoT Solutions Datasheet', type: 'PDF', size: '2.1 MB', date: '2025-05-20' },
                  { name: 'EdgeNode AI Spec Sheet', type: 'PDF', size: '1.8 MB', date: '2025-05-15' },
                  { name: 'Manufacturing Capabilities', type: 'PDF', size: '3.5 MB', date: '2025-05-10' },
                  { name: 'Case Study - AutoTech', type: 'DOCX', size: '890 KB', date: '2025-04-28' },
                ].map((doc, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '500' }}>{doc.name}</td>
                    <td><span className="badge badge-primary">{doc.type}</span></td>
                    <td>{doc.size}</td>
                    <td style={{ color: 'var(--color-text-muted)' }}>{doc.date}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <button className="btn btn-secondary btn-sm" style={{ padding: '0.3rem 0.6rem' }}><Eye size={14} /></button>
                        <button className="btn-icon" style={{ color: 'var(--color-danger)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Blog Edit Modal */}
      {showModal && editBlog && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editBlog.title ? 'Edit Blog Post' : 'New Blog Post'}</h3>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Title *</label>
                <input type="text" value={editBlog.title} onChange={e => setEditBlog({ ...editBlog, title: e.target.value })} placeholder="Blog post title" />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Category</label>
                  <select value={editBlog.category} onChange={e => setEditBlog({ ...editBlog, category: e.target.value })}>
                    <option>IoT</option>
                    <option>Embedded</option>
                    <option>AI</option>
                    <option>Drones</option>
                    <option>Manufacturing</option>
                    <option>Company News</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={editBlog.status} onChange={e => setEditBlog({ ...editBlog, status: e.target.value })}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Content</label>
                <textarea rows={6} placeholder="Write your blog content here..."></textarea>
              </div>
              <div className="form-group">
                <label>Featured Image</label>
                <div style={{ border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-md)', padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  <Upload size={24} style={{ marginBottom: '0.5rem' }} />
                  <p style={{ fontSize: '0.875rem' }}>Drag & drop or click to upload</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleSave}>Save Post</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
