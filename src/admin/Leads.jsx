import { useState } from 'react'
import AdminLayout from './AdminLayout'
import { Search, Filter, Eye, Edit, Trash2, Plus, X, MessageSquare } from 'lucide-react'

const initialLeads = [
  { id: 1, name: 'Vikram Patel', email: 'vikram@autotech.com', phone: '+91 98765 43210', company: 'AutoTech Solutions', category: 'Service Inquiry', service: 'IoT Solutions', status: 'new', date: '2025-06-10 14:30', notes: '' },
  { id: 2, name: 'Sarah Chen', email: 'sarah@meddevice.com', phone: '+1 555-0142', company: 'MedDevice Inc', category: 'Product Inquiry', service: 'EdgeNode AI Module', status: 'contacted', date: '2025-06-09 10:15', notes: 'Interested in bulk pricing. Follow up scheduled.' },
  { id: 3, name: 'Rajesh Agarwal', email: 'rajesh@smartfarm.com', phone: '+91 87654 32109', company: 'SmartFarm Ltd', category: 'General', service: '-', status: 'new', date: '2025-06-09 09:00', notes: '' },
  { id: 4, name: 'Priya Deshmukh', email: 'priya@defencetech.in', phone: '+91 76543 21098', company: 'DefenceTech', category: 'Service Inquiry', service: 'Embedded Systems', status: 'closed', date: '2025-06-08 16:45', notes: 'Contract signed for ruggedized computing module.' },
  { id: 5, name: 'John Mitchell', email: 'john@logitrack.com', phone: '+1 555-0198', company: 'LogiTrack Corp', category: 'Product Inquiry', service: 'TelemBox Tracker', status: 'contacted', date: '2025-06-07 11:30', notes: 'Demo scheduled for June 15.' },
  { id: 6, name: 'Anita Reddy', email: 'anita@citygovt.in', phone: '+91 65432 10987', company: 'City Municipal Corp', category: 'Service Inquiry', service: 'Camera Systems', status: 'new', date: '2025-06-06 13:20', notes: '' },
  { id: 7, name: 'Mark Thompson', email: 'mark@agriworld.com', phone: '+44 7700 900123', company: 'AgriWorld UK', category: 'Product Inquiry', service: 'DroneCtrl X1', status: 'contacted', date: '2025-06-05 08:00', notes: 'Evaluating for UK agricultural market.' },
  { id: 8, name: 'Deepak Joshi', email: 'deepak@factoryplus.com', phone: '+91 54321 09876', company: 'FactoryPlus', category: 'Service Inquiry', service: 'Manufacturing Services', status: 'closed', date: '2025-06-04 15:10', notes: 'Order placed for 200 units PCB assembly.' },
]

export default function Leads() {
  const [leads, setLeads] = useState(initialLeads)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedLead, setSelectedLead] = useState(null)
  const [showDetail, setShowDetail] = useState(false)

  const filtered = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const updateStatus = (id, newStatus) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l))
  }

  const counts = {
    all: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    closed: leads.filter(l => l.status === 'closed').length,
  }

  return (
    <AdminLayout title="Lead Management" subtitle="Track and manage all customer inquiries.">
      {/* Summary Cards */}
      <div className="stat-grid" style={{ marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Inquiries', value: counts.all, color: 'primary' },
          { label: 'New', value: counts.new, color: 'primary' },
          { label: 'Contacted', value: counts.contacted, color: 'warning' },
          { label: 'Closed', value: counts.closed, color: 'success' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ cursor: 'pointer' }} onClick={() => setStatusFilter(i === 0 ? 'all' : s.label.toLowerCase())}>
            <div className={`icon ${s.color}`} style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <MessageSquare size={18} />
            </div>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="search-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, company, or email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: 'auto', minWidth: '150px' }}>
          <option value="all">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* Leads Table */}
      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h3>Inquiries ({filtered.length})</h3>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Category</th>
              <th>Service/Product</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(lead => (
              <tr key={lead.id}>
                <td>
                  <div style={{ fontWeight: '500' }}>{lead.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{lead.email}</div>
                </td>
                <td>{lead.company}</td>
                <td><span className="badge badge-primary">{lead.category}</span></td>
                <td style={{ fontSize: '0.85rem' }}>{lead.service}</td>
                <td>
                  <select
                    value={lead.status}
                    onChange={e => updateStatus(lead.id, e.target.value)}
                    style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem', width: 'auto', minWidth: '100px' }}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </td>
                <td style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{lead.date}</td>
                <td>
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '0.3rem 0.6rem' }}
                    onClick={() => { setSelectedLead(lead); setShowDetail(true) }}
                  >
                    <Eye size={14} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lead Detail Modal */}
      {showDetail && selectedLead && (
        <div className="modal-overlay" onClick={() => setShowDetail(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h3>Inquiry Details</h3>
              <button onClick={() => setShowDetail(false)} style={{ fontSize: '1.5rem', color: 'var(--color-text-muted)' }}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Name</label>
                  <p style={{ fontWeight: '500' }}>{selectedLead.name}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Company</label>
                  <p style={{ fontWeight: '500' }}>{selectedLead.company}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Email</label>
                  <p>{selectedLead.email}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Phone</label>
                  <p>{selectedLead.phone}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Category</label>
                  <span className="badge badge-primary">{selectedLead.category}</span>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Service/Product</label>
                  <p>{selectedLead.service}</p>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Status</label>
                  <span className={`status-badge status-${selectedLead.status}`}>{selectedLead.status}</span>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.2rem' }}>Date</label>
                  <p>{selectedLead.date}</p>
                </div>
              </div>

              {/* Follow-up Notes */}
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.5rem' }}>Internal Follow-Up Notes</label>
                <textarea
                  value={selectedLead.notes}
                  onChange={e => {
                    const updated = { ...selectedLead, notes: e.target.value }
                    setSelectedLead(updated)
                    setLeads(leads.map(l => l.id === updated.id ? updated : l))
                  }}
                  placeholder="Add internal notes..."
                  rows={3}
                />
              </div>

              {/* Lead Timeline */}
              <div style={{ marginTop: '1.5rem' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.75rem' }}>Lead Timeline</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem', borderLeft: '2px solid var(--color-border)' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: '600' }}>{selectedLead.date}</div>
                    <p style={{ fontSize: '0.875rem' }}>Inquiry received via website contact form</p>
                  </div>
                  {selectedLead.status !== 'new' && (
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-warning)', fontWeight: '600' }}>Follow-up</div>
                      <p style={{ fontSize: '0.875rem' }}>Status updated to "{selectedLead.status}"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowDetail(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
