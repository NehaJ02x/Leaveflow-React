import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import LeaveRequestModal from '../../components/modals/LeaveRequestModal'
import Card from '../../components/ui/Card'
import { FiCalendar, FiPlus, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi'
import './Views.css'

function LeavePage() {
  const { state } = useApp()
  const [showModal, setShowModal] = useState(false)
  const { leaveBalance, leaveRequests } = state

  const approved = leaveRequests.filter(l => l.status === 'approved').length
  const pending = leaveRequests.filter(l => l.status === 'pending').length

  return (
    <div className="view-page">
      <div className="view-header">
        <div>
          <h1>Leave Management</h1>
          <p>Request time off and track your leave balance</p>
        </div>
        <button className="view-primary-btn" onClick={() => setShowModal(true)}>
          <FiPlus /> New Request
        </button>
      </div>

      <LeaveRequestModal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* Leave Balance */}
      <div className="view-stats-row">
        {Object.entries(leaveBalance).map(([key, val]) => (
          <div key={key} className="view-stat-card stat-purple">
            <FiCalendar />
            <div>
              <span className="view-stat-num">{val.remaining}<small>/{val.total}</small></span>
              <span className="view-stat-label">{key.charAt(0).toUpperCase() + key.slice(1)} Leave</span>
            </div>
            <div className="stat-mini-bar">
              <div className="stat-mini-fill" style={{ width: `${(val.remaining / val.total) * 100}%` }}></div>
            </div>
          </div>
        ))}
        <div className="view-stat-card stat-green">
          <FiCheckCircle />
          <div>
            <span className="view-stat-num">{approved}</span>
            <span className="view-stat-label">Approved</span>
          </div>
        </div>
      </div>

      {/* Leave History */}
      <Card>
        <Card.Header icon={<FiClock />} title="Leave History" />
        <Card.Body>
          {leaveRequests.length === 0 ? (
            <div className="view-empty">
              <FiCalendar />
              <p>No leave requests yet</p>
              <button className="view-primary-btn small" onClick={() => setShowModal(true)}>
                <FiPlus /> Create Request
              </button>
            </div>
          ) : (
            <div className="leave-table">
              <div className="leave-table-header">
                <span>Type</span>
                <span>From</span>
                <span>To</span>
                <span>Reason</span>
                <span>Status</span>
              </div>
              {leaveRequests.map(req => (
                <div key={req.id} className="leave-table-row">
                  <span className="leave-table-type">{req.type}</span>
                  <span>{req.from}</span>
                  <span>{req.to}</span>
                  <span className="leave-table-reason">{req.reason}</span>
                  <span className={`leave-table-status status-chip-${req.status}`}>
                    {req.status === 'approved' && <FiCheckCircle />}
                    {req.status === 'pending' && <FiClock />}
                    {req.status === 'rejected' && <FiXCircle />}
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  )
}

export default LeavePage
