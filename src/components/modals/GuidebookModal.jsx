import { FiBook, FiX, FiClock, FiCalendar, FiShield, FiUsers } from 'react-icons/fi'
import './Modals.css'

const SECTIONS = [
  {
    icon: <FiClock />,
    title: 'Working Hours',
    content: 'Monday to Friday: 10:00 AM – 7:00 PM | Saturday: 9:00 AM – 2:00 PM | Sunday: Off. Employees must maintain minimum 90% attendance.',
  },
  {
    icon: <FiCalendar />,
    title: 'Leave Policy',
    content: '12 Casual Leaves, 10 Sick Leaves, 15 Earned Leaves per year. Planned leaves must be applied 3 working days in advance. Sick leave beyond 2 days requires medical certificate.',
  },
  {
    icon: <FiUsers />,
    title: 'Code of Conduct',
    content: 'Maintain professionalism and respect towards colleagues. Follow project deadlines. Participate in team meetings. Report any issues through proper channels.',
  },
  {
    icon: <FiShield />,
    title: 'IT & Security Policy',
    content: 'Use company-approved software only. Do not share credentials. Lock your workstation when away. Report suspicious activities to IT team immediately.',
  },
]

function GuidebookModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-wide" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <FiBook className="modal-header-icon" />
            <div>
              <h2>Employee Guidebook</h2>
              <p>Ralakde Automation — Company Policies & Guidelines</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>

        <div className="modal-body">
          <div className="guidebook-grid">
            {SECTIONS.map((section, i) => (
              <div key={i} className="guidebook-section">
                <div className="guidebook-section-header">
                  <span className="guidebook-section-icon">{section.icon}</span>
                  <h4>{section.title}</h4>
                </div>
                <p>{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GuidebookModal
