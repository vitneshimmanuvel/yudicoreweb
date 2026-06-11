import AdminLayout from './AdminLayout'
import { Eye, MessageSquare, TrendingUp, Globe, BarChart3 } from 'lucide-react'

const trafficData = [
  { month: 'Jan', visitors: 8420, inquiries: 28 },
  { month: 'Feb', visitors: 9150, inquiries: 35 },
  { month: 'Mar', visitors: 10800, inquiries: 42 },
  { month: 'Apr', visitors: 9600, inquiries: 31 },
  { month: 'May', visitors: 12200, inquiries: 55 },
  { month: 'Jun', visitors: 12847, inquiries: 47 },
]

const leadSources = [
  { source: 'Website Contact Form', count: 128, percent: 45 },
  { source: 'Service Inquiry', count: 72, percent: 25 },
  { source: 'Product Inquiry', count: 48, percent: 17 },
  { source: 'Career Application', count: 36, percent: 13 },
]

const topPages = [
  { page: '/', name: 'Home', views: 4521 },
  { page: '/services', name: 'Services', views: 2847 },
  { page: '/products', name: 'Products', views: 1932 },
  { page: '/contact', name: 'Contact', views: 1654 },
  { page: '/portfolio', name: 'Portfolio', views: 1203 },
  { page: '/careers', name: 'Careers', views: 690 },
  { page: '/about', name: 'About', views: 580 },
  { page: '/technology', name: 'Technology', views: 420 },
]

const monthlyLeadSummary = [
  { month: 'January', new: 18, contacted: 8, closed: 2, total: 28 },
  { month: 'February', new: 20, contacted: 10, closed: 5, total: 35 },
  { month: 'March', new: 25, contacted: 12, closed: 5, total: 42 },
  { month: 'April', new: 15, contacted: 10, closed: 6, total: 31 },
  { month: 'May', new: 30, contacted: 15, closed: 10, total: 55 },
  { month: 'June', new: 22, contacted: 15, closed: 10, total: 47 },
]

export default function Analytics() {
  const maxVisitors = Math.max(...trafficData.map(d => d.visitors))

  return (
    <AdminLayout title="Analytics Dashboard" subtitle="Website traffic, lead metrics and performance insights.">
      {/* Top Stats */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="icon primary"><Globe size={22} /></div>
          </div>
          <h3>12,847</h3>
          <p>Total Visitors (This Month)</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="icon success"><MessageSquare size={22} /></div>
          </div>
          <h3>284</h3>
          <p>Total Inquiries (YTD)</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="icon warning"><TrendingUp size={22} /></div>
          </div>
          <h3>47</h3>
          <p>Leads This Month</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <div className="icon primary"><Eye size={22} /></div>
          </div>
          <h3>3:42</h3>
          <p>Avg. Session Duration</p>
        </div>
      </div>

      {/* Traffic Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="chart-placeholder">
          <div className="chart-header">
            <h3>Traffic Overview</h3>
            <span className="badge badge-primary">Last 6 Months</span>
          </div>
          <div className="chart-bar-container">
            {trafficData.map((d, i) => (
              <div
                key={i}
                className="chart-bar"
                style={{ height: `${(d.visitors / maxVisitors) * 100}%` }}
                title={`${d.month}: ${d.visitors.toLocaleString()} visitors`}
              >
                <span className="chart-bar-label">{d.month}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            {trafficData.map((d, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{d.month}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{d.visitors.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Source */}
        <div className="chart-placeholder">
          <div className="chart-header">
            <h3>Lead Sources</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {leadSources.map((s, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{s.source}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{s.count} ({s.percent}%)</span>
                </div>
                <div style={{ height: '8px', background: 'var(--color-bg-alt)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${s.percent}%`, height: '100%', background: 'var(--color-primary)', borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Pages & Monthly Lead Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Popular Pages */}
        <div className="admin-table-wrapper">
          <div className="admin-table-header">
            <h3>Popular Pages</h3>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Path</th>
                <th>Views</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((p, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: '500' }}>{p.name}</td>
                  <td style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{p.page}</td>
                  <td>{p.views.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Monthly Lead Summary */}
        <div className="admin-table-wrapper">
          <div className="admin-table-header">
            <h3>Monthly Lead Summary</h3>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>New</th>
                <th>Contacted</th>
                <th>Closed</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {monthlyLeadSummary.map((m, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: '500' }}>{m.month}</td>
                  <td><span className="badge badge-primary">{m.new}</span></td>
                  <td><span className="badge badge-warning">{m.contacted}</span></td>
                  <td><span className="badge badge-success">{m.closed}</span></td>
                  <td style={{ fontWeight: '600' }}>{m.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  )
}
