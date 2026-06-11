import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, FileText, Image, FolderOpen,
  BarChart3, MessageSquare, Settings, ChevronLeft
} from 'lucide-react'

const menuItems = [
  { section: 'Overview', items: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
  ]},
  { section: 'Management', items: [
    { icon: MessageSquare, label: 'Lead Management', path: '/admin/leads' },
    { icon: FileText, label: 'Content & Blogs', path: '/admin/content' },
    { icon: Image, label: 'Banners', path: '/admin/banners' },
    { icon: FolderOpen, label: 'Projects', path: '/admin/projects' },
  ]},
  { section: 'Settings', items: [
    { icon: Users, label: 'User Management', path: '/admin/users' },
  ]},
]

export default function AdminSidebar() {
  const location = useLocation()

  return (
    <aside className="admin-sidebar">
      <div style={{ padding: '0 1rem 1.5rem', borderBottom: '1px solid var(--color-dark-border)', marginBottom: '1rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary-light)', fontSize: '0.85rem', fontWeight: '500' }}>
          <ChevronLeft size={16} /> Back to Website
        </Link>
      </div>
      <nav className="admin-sidebar-nav">
        {menuItems.map((section, i) => (
          <div key={i} className="admin-sidebar-section">
            <div className="admin-sidebar-section-title">{section.section}</div>
            {section.items.map((item, j) => (
              <Link
                key={j}
                to={item.path}
                className={location.pathname === item.path ? 'active' : ''}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
