import AdminLayout from './AdminLayout'
import {
  MessageSquare, Users, Eye, TrendingUp,
  ArrowUpRight, ArrowDownRight, BarChart3
} from 'lucide-react'

const stats = [
  { icon: Eye, label: 'Website Visitors', value: '12,847', trend: '+14.2%', up: true, color: 'primary' },
  { icon: MessageSquare, label: 'Total Inquiries', value: '284', trend: '+8.5%', up: true, color: 'success' },
  { icon: TrendingUp, label: 'Monthly Leads', value: '47', trend: '+22.1%', up: true, color: 'warning' },
  { icon: Users, label: 'Active Users', value: '5', trend: '0%', up: true, color: 'primary' },
]

const recentLeads = [
  { name: 'Vikram Patel', company: 'AutoTech Solutions', category: 'Service Inquiry', status: 'new', date: '2025-06-10' },
  { name: 'Sarah Chen', company: 'MedDevice Inc', category: 'Product Inquiry', status: 'contacted', date: '2025-06-09' },
  { name: 'Rajesh Agarwal', company: 'SmartFarm Ltd', category: 'General', status: 'new', date: '2025-06-09' },
  { name: 'Priya Deshmukh', company: 'DefenceTech', category: 'Service Inquiry', status: 'closed', date: '2025-06-08' },
  { name: 'John Mitchell', company: 'LogiTrack Corp', category: 'Product Inquiry', status: 'contacted', date: '2025-06-07' },
]

const monthlyData = [
  { month: 'Jan', value: 28 },
  { month: 'Feb', value: 35 },
  { month: 'Mar', value: 42 },
  { month: 'Apr', value: 31 },
  { month: 'May', value: 55 },
  { month: 'Jun', value: 47 },
  { month: 'Jul', value: 38 },
  { month: 'Aug', value: 62 },
  { month: 'Sep', value: 51 },
  { month: 'Oct', value: 44 },
  { month: 'Nov', value: 58 },
  { month: 'Dec', value: 67 },
]

const popularPages = [
  { page: 'Home', views: '4,521', percent: 35 },
  { page: 'Services', views: '2,847', percent: 22 },
  { page: 'Products', views: '1,932', percent: 15 },
  { page: 'Contact', views: '1,654', percent: 13 },
  { page: 'Portfolio', views: '1,203', percent: 9 },
  { page: 'Careers', views: '690', percent: 6 },
]

export default function Dashboard() {
  const maxVal = Math.max(...monthlyData.map(d => d.value))

  return (
    <AdminLayout title="Dashboard" subtitle="Welcome back! Here's your website overview.">
      {/* Stats */}
      <div className="stat-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-header">
              <div className={`icon ${s.color}`}>
                <s.icon size={22} />
              </div>
              <span className={`trend ${s.up ? 'up' : 'down'}`}>
                {s.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {s.trend}
              </span>
            </div>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts & Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Monthly Leads Chart */}
        <div className="chart-placeholder">
          <div className="chart-header">
            <h3>Monthly Inquiries</h3>
            <span className="badge badge-primary">2025</span>
          </div>
          <div className="chart-bar-container">
            {monthlyData.map((d, i) => (
              <div
                key={i}
                className="chart-bar"
                style={{ height: `${(d.value / maxVal) * 100}%` }}
                title={`${d.month}: ${d.value} inquiries`}
              >
                <span className="chart-bar-label">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Pages */}
        <div className="chart-placeholder">
          <div className="chart-header">
            <h3>Popular Pages</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {popularPages.map((p, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: '500' }}>{p.page}</span>
                  <span style={{ color: 'var(--color-text-muted)' }}>{p.views}</span>
                </div>
                <div style={{ height: '6px', background: 'var(--color-bg-alt)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${p.percent}%`, height: '100%', background: 'var(--color-primary)', borderRadius: '3px', transition: 'width 0.5s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Leads Table */}
      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h3>Recent Inquiries</h3>
          <a href="/admin/leads" className="btn btn-secondary btn-sm">View All</a>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Category</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentLeads.map((lead, i) => (
              <tr key={i}>
                <td style={{ fontWeight: '500' }}>{lead.name}</td>
                <td>{lead.company}</td>
                <td>{lead.category}</td>
                <td>
                  <span className={`status-badge status-${lead.status}`}>{lead.status}</span>
                </td>
                <td style={{ color: 'var(--color-text-muted)' }}>{lead.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
