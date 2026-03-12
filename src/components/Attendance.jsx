import { FiTrendingUp } from 'react-icons/fi'
import './Attendance.css'

const months = [
  { month: 'Jan', present: 22, absent: 1, leave: 2, total: 25 },
  { month: 'Feb', present: 20, absent: 2, leave: 1, total: 23 },
  { month: 'Mar', present: 18, absent: 0, leave: 3, total: 21 },
]

function Attendance() {
  return (
    <div className="attendance-section">
      <div className="attendance-header">
        <FiTrendingUp className="att-icon" />
        <h3>Attendance Overview</h3>
      </div>
      <div className="attendance-months">
        {months.map(m => (
          <div key={m.month} className="month-card">
            <span className="month-name">{m.month}</span>
            <div className="month-bar-container">
              <div className="month-bar" style={{ width: `${(m.present / m.total) * 100}%` }}></div>
            </div>
            <span className="month-percent">{Math.round((m.present / m.total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Attendance
