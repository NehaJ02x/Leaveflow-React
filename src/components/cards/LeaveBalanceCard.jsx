import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiCalendar } from 'react-icons/fi'
import './Cards.css'

function LeaveBalanceCard({ onRequestLeave }) {
  const { state } = useApp()
  const { leaveBalance, leaveRequests } = state
  const pendingCount = leaveRequests.filter(l => l.status === 'pending').length

  return (
    <Card color="purple">
      <Card.Header
        icon={<FiCalendar />}
        title="Leave Balance"
        badge={pendingCount > 0 ? { text: `${pendingCount} Pending`, type: 'warning' } : null}
      />
      <Card.Body>
        <div className="leave-balance-grid">
          {Object.entries(leaveBalance).map(([key, val]) => (
            <div key={key} className="leave-balance-item">
              <div className="leave-balance-header">
                <span className="leave-balance-type">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <span className="leave-balance-count">{val.remaining}/{val.total}</span>
              </div>
              <div className="leave-balance-bar">
                <div
                  className="leave-balance-fill"
                  style={{ width: `${(val.remaining / val.total) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <button className="action-btn btn-purple" onClick={onRequestLeave}>
          <FiCalendar /> Request Time Off
        </button>
      </Card.Body>
    </Card>
  )
}

export default LeaveBalanceCard
