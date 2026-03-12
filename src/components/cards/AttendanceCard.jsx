import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiCheckCircle } from 'react-icons/fi'
import './Cards.css'

function AttendanceCard() {
  const { state } = useApp()
  const { monthly } = state.attendance
  const percentage = Math.round((monthly.present / monthly.total) * 100)

  return (
    <Card color="indigo">
      <Card.Header icon={<FiCheckCircle />} title="Attendance" badge={{ text: `${percentage}%`, type: percentage >= 80 ? 'success' : 'warning' }} />
      <Card.Body>
        <div className="attendance-stats">
          <div className="att-stat">
            <span className="att-stat-num green">{monthly.present}</span>
            <span className="att-stat-label">Present</span>
          </div>
          <div className="att-stat">
            <span className="att-stat-num red">{monthly.absent}</span>
            <span className="att-stat-label">Absent</span>
          </div>
          <div className="att-stat">
            <span className="att-stat-num yellow">{monthly.leave}</span>
            <span className="att-stat-label">Leave</span>
          </div>
        </div>
        <div className="att-bar">
          <div className="att-bar-fill" style={{ width: `${percentage}%` }}></div>
        </div>
      </Card.Body>
    </Card>
  )
}

export default AttendanceCard
