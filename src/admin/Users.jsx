import { useState } from 'react'
import AdminLayout from './AdminLayout'
import { Plus, Edit, Trash2, X, Shield, UserCheck, Pencil } from 'lucide-react'

const initialUsers = [
  { id: 1, name: 'Rajesh Kumar', email: 'rajesh@yudicore.com', role: 'Admin', status: 'active', lastLogin: '2025-06-10 14:30' },
  { id: 2, name: 'Priya Sharma', email: 'priya@yudicore.com', role: 'Admin', status: 'active', lastLogin: '2025-06-10 10:15' },
  { id: 3, name: 'Arun Mehta', email: 'arun@yudicore.com', role: 'Content Editor', status: 'active', lastLogin: '2025-06-09 16:00' },
  { id: 4, name: 'Sneha Patel', email: 'sneha@yudicore.com', role: 'Content Editor', status: 'active', lastLogin: '2025-06-08 09:45' },
  { id: 5, name: 'Deepak Joshi', email: 'deepak@yudicore.com', role: 'Marketing', status: 'active', lastLogin: '2025-06-07 11:20' },
  { id: 6, name: 'Anita Reddy', email: 'anita@yudicore.com', role: 'Marketing', status: 'inactive', lastLogin: '2025-05-15 14:00' },
]

const roleIcons = {
  'Admin': Shield,
  'Content Editor': Pencil,
  'Marketing': UserCheck,
}

export default function Users() {
  const [users, setUsers] = useState(initialUsers)
  const [showModal, setShowModal] = useState(false)
  const [editUser, setEditUser] = useState(null)

  const handleAdd = () => {
    setEditUser({ id: Date.now(), name: '', email: '', role: 'Content Editor', status: 'active', lastLogin: '-' })
    setShowModal(true)
  }

  const handleEdit = (user) => {
    setEditUser({ ...user })
    setShowModal(true)
  }

  const handleSave = () => {
    if (users.find(u => u.id === editUser.id)) {
      setUsers(users.map(u => u.id === editUser.id ? editUser : u))
    } else {
      setUsers([...users, editUser])
    }
    setShowModal(false)
  }

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id))
  }

  return (
    <AdminLayout title="User Management" subtitle="Manage admin users, content editors and marketing users.">
      {/* Role Summary */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1.5rem' }}>
        {['Admin', 'Content Editor', 'Marketing'].map(role => {
          const RoleIcon = roleIcons[role]
          const count = users.filter(u => u.role === role).length
          return (
            <div key={role} className="stat-card">
              <div className="stat-card-header">
                <div className="icon primary">
                  <RoleIcon size={20} />
                </div>
              </div>
              <h3>{count}</h3>
              <p>{role}s</p>
            </div>
          )
        })}
      </div>

      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h3>All Users ({users.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={handleAdd}>
            <Plus size={16} /> Add User
          </button>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: 'var(--radius-full)',
                      background: 'var(--color-primary)', color: 'white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.8rem', fontWeight: '700'
                    }}>
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontWeight: '500' }}>{user.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{user.email}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-primary">{user.role}</span></td>
                <td><span className={`status-badge status-${user.status}`}>{user.status}</span></td>
                <td style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{user.lastLogin}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button className="btn-icon" style={{ color: 'var(--color-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} onClick={() => handleEdit(user)}>
                      <Edit size={14} />
                    </button>
                    <button className="btn-icon" style={{ color: 'var(--color-danger)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} onClick={() => handleDelete(user.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Modal */}
      {showModal && editUser && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editUser.name ? 'Edit User' : 'Add User'}</h3>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" value={editUser.name} onChange={e => setEditUser({ ...editUser, name: e.target.value })} placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" value={editUser.email} onChange={e => setEditUser({ ...editUser, email: e.target.value })} placeholder="email@yudicore.com" />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select value={editUser.role} onChange={e => setEditUser({ ...editUser, role: e.target.value })}>
                    <option>Admin</option>
                    <option>Content Editor</option>
                    <option>Marketing</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={editUser.status} onChange={e => setEditUser({ ...editUser, status: e.target.value })}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              {!editUser.name && (
                <div className="form-group">
                  <label>Temporary Password *</label>
                  <input type="password" placeholder="Set temporary password" />
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleSave}>Save User</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
