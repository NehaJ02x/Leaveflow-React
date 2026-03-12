import Card from '../../components/ui/Card'
import { FiBook, FiClock, FiCalendar, FiShield, FiUsers, FiAlertCircle, FiMonitor } from 'react-icons/fi'
import './Views.css'

const POLICIES = [
  {
    icon: <FiClock />,
    title: 'Working Hours',
    color: '#4f46e5',
    content: 'Monday to Friday: 10:00 AM – 7:00 PM. Saturday: 9:00 AM – 2:00 PM. Sunday: Off. Employees must log in and out daily using LeaveFlow.',
  },
  {
    icon: <FiCalendar />,
    title: 'Leave Policy',
    color: '#8b5cf6',
    content: '12 Casual Leaves, 10 Sick Leaves, 15 Earned Leaves per year. Planned leaves must be applied 3 working days in advance. Sick leave beyond 2 consecutive days requires a medical certificate.',
  },
  {
    icon: <FiUsers />,
    title: 'Code of Conduct',
    color: '#14b8a6',
    content: 'Maintain professionalism, meet deadlines, participate in team meetings. Harassment of any kind is strictly prohibited.',
  },
  {
    icon: <FiShield />,
    title: 'IT & Security',
    color: '#ef4444',
    content: 'Use only company-approved software. Do not share credentials. Lock your workstation when away. Report suspicious activities to IT immediately.',
  },
  {
    icon: <FiMonitor />,
    title: 'Remote Work Policy',
    color: '#3b82f6',
    content: 'WFH must be approved by manager 1 day in advance. Employees must be available on communication channels during work hours.',
  },
  {
    icon: <FiAlertCircle />,
    title: 'Attendance Rules',
    color: '#f59e0b',
    content: 'Minimum 90% attendance required. 3 consecutive unapproved absences may lead to disciplinary action. Late arrivals beyond 15 minutes are marked as half-day.',
  },
]

function GuidebookPage() {
  return (
    <div className="view-page">
      <div className="view-header">
        <h1>Employee Guidebook</h1>
        <p>Ralakde Automation — Company policies and guidelines</p>
      </div>

      <div className="guidebook-full-grid">
        {POLICIES.map((policy, i) => (
          <Card key={i}>
            <div className="guidebook-full-item">
              <div className="guidebook-full-icon" style={{ background: `${policy.color}15`, color: policy.color }}>
                {policy.icon}
              </div>
              <h3>{policy.title}</h3>
              <p>{policy.content}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default GuidebookPage
