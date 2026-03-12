import { useApp } from '../../context/AppContext'
import {
  FiHome, FiClock, FiCalendar, FiUsers, FiCheckCircle,
  FiUser, FiBook, FiBarChart2, FiSettings, FiX, FiFileText
} from 'react-icons/fi'
import './Sidebar.css'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <FiHome />, color: '#4f46e5' },
  { id: 'attendance', label: 'Attendance', icon: <FiCheckCircle />, color: '#10b981' },
  { id: 'leave', label: 'Leave Management', icon: <FiCalendar />, color: '#8b5cf6' },
  { id: 'timetracking', label: 'Time Tracking', icon: <FiClock />, color: '#3b82f6' },
  { id: 'team', label: 'Team', icon: <FiUsers />, color: '#14b8a6' },
  { id: 'reports', label: 'Reports', icon: <FiBarChart2 />, color: '#f59e0b' },
  { id: 'guidebook', label: 'Guidebook', icon: <FiBook />, color: '#f97316' },
  { id: 'profile', label: 'My Profile', icon: <FiUser />, color: '#ec4899' },
  { id: 'settings', label: 'Settings', icon: <FiSettings />, color: '#64748b' },
]

function Sidebar({ isOpen, onClose, activePage, onPageChange }) {
  const { state } = useApp()
  const pendingLeaves = state.leaveRequests.filter(l => l.status === 'pending').length

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span className="sidebar-brand-icon">LF</span>
            <div className="sidebar-brand-text">
              <h2>LeaveFlow</h2>
              <span>Ralakde Automation</span>
            </div>
          </div>
          <button className="sidebar-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* User Mini Card */}
        <div className="sidebar-user" onClick={() => { onPageChange('profile'); onClose(); }}>
          <div className="sidebar-user-avatar">
            {state.user.name.charAt(0)}
          </div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{state.user.name}</span>
            <span className="sidebar-user-role">{state.user.role}</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <span className="sidebar-nav-label">Main Menu</span>
          {NAV_ITEMS.slice(0, 4).map(item => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => { onPageChange(item.id); onClose(); }}
            >
              <span className="sidebar-nav-icon" style={{ '--accent': item.color }}>{item.icon}</span>
              <span className="sidebar-nav-text">{item.label}</span>
              {item.id === 'leave' && pendingLeaves > 0 && (
                <span className="sidebar-nav-badge">{pendingLeaves}</span>
              )}
              {activePage === item.id && <span className="sidebar-active-bar"></span>}
            </button>
          ))}

          <span className="sidebar-nav-label">Others</span>
          {NAV_ITEMS.slice(4).map(item => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => { onPageChange(item.id); onClose(); }}
            >
              <span className="sidebar-nav-icon" style={{ '--accent': item.color }}>{item.icon}</span>
              <span className="sidebar-nav-text">{item.label}</span>
              {activePage === item.id && <span className="sidebar-active-bar"></span>}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-footer-card">
            <FiFileText />
            <div>
              <p>Need help?</p>
              <span>Check the guidebook</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
