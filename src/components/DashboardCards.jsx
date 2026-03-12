import { useState, useEffect } from 'react'
import {
  FiLogIn, FiLogOut, FiCoffee, FiClock, FiCalendar,
  FiUsers, FiCheckCircle, FiActivity, FiBook, FiPlay, FiSquare, FiSend
} from 'react-icons/fi'
import './DashboardCards.css'

function DashboardCards() {
  const [clockedIn, setClockedIn] = useState(false)
  const [clockInTime, setClockInTime] = useState(null)
  const [onBreak, setOnBreak] = useState(false)
  const [workSeconds, setWorkSeconds] = useState(0)
  const [showLeaveForm, setShowLeaveForm] = useState(false)
  const [showGuidebook, setShowGuidebook] = useState(false)
  const [leaveForm, setLeaveForm] = useState({ type: 'Casual Leave', from: '', to: '', reason: '' })
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    let timer
    if (clockedIn && !onBreak) {
      timer = setInterval(() => setWorkSeconds(s => s + 1), 1000)
    }
    return () => clearInterval(timer)
  }, [clockedIn, onBreak])

  const formatDuration = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const addNotification = (msg) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, msg }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  const handleClockIn = () => {
    setClockedIn(true)
    setClockInTime(new Date())
    setWorkSeconds(0)
    addNotification('Clocked in successfully!')
  }

  const handleClockOut = () => {
    setClockedIn(false)
    setOnBreak(false)
    setClockInTime(null)
    addNotification(`Clocked out. Worked: ${formatDuration(workSeconds)}`)
  }

  const handleBreak = () => {
    if (!clockedIn) {
      addNotification('Please clock in first!')
      return
    }
    setOnBreak(!onBreak)
    addNotification(onBreak ? 'Break ended. Back to work!' : 'Break started. Enjoy!')
  }

  const handleLeaveSubmit = (e) => {
    e.preventDefault()
    addNotification('Leave request submitted!')
    setShowLeaveForm(false)
    setLeaveForm({ type: 'Casual Leave', from: '', to: '', reason: '' })
  }

  const getStatus = () => {
    if (!clockedIn) return { label: 'Offline', color: 'status-offline' }
    if (onBreak) return { label: 'On Break', color: 'status-break' }
    return { label: 'Working', color: 'status-working' }
  }

  const status = getStatus()

  const cards = [
    {
      id: 'clock-in',
      icon: <FiLogIn />,
      title: 'Clock In',
      color: 'green',
      content: (
        <div className="card-action">
          {clockedIn ? (
            <p className="card-status active">Clocked in at {clockInTime?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</p>
          ) : (
            <button className="action-btn green" onClick={handleClockIn}>
              <FiPlay /> Clock In
            </button>
          )}
        </div>
      ),
    },
    {
      id: 'clock-out',
      icon: <FiLogOut />,
      title: 'Clock Out',
      color: 'red',
      content: (
        <div className="card-action">
          {clockedIn ? (
            <button className="action-btn red" onClick={handleClockOut}>
              <FiSquare /> Clock Out
            </button>
          ) : (
            <p className="card-status muted">Not clocked in</p>
          )}
        </div>
      ),
    },
    {
      id: 'break',
      icon: <FiCoffee />,
      title: 'Break',
      color: 'yellow',
      content: (
        <div className="card-action">
          <button
            className={`action-btn ${onBreak ? 'yellow' : 'outline'}`}
            onClick={handleBreak}
          >
            <FiCoffee /> {onBreak ? 'End Break' : 'Start Break'}
          </button>
          {onBreak && <p className="card-status break">On break...</p>}
        </div>
      ),
    },
    {
      id: 'time-tracking',
      icon: <FiClock />,
      title: 'Time Tracking',
      color: 'blue',
      content: (
        <div className="card-action">
          <div className="timer-display">{formatDuration(workSeconds)}</div>
          <p className="card-status muted">
            {clockedIn ? (onBreak ? 'Timer paused' : 'Timer running') : 'Not started'}
          </p>
        </div>
      ),
    },
    {
      id: 'leave',
      icon: <FiCalendar />,
      title: 'Request Time Off',
      color: 'purple',
      content: (
        <div className="card-action">
          <button className="action-btn purple" onClick={() => setShowLeaveForm(true)}>
            <FiSend /> Request Leave
          </button>
        </div>
      ),
    },
    {
      id: 'team-calendar',
      icon: <FiUsers />,
      title: 'Team Calendar',
      color: 'teal',
      content: (
        <div className="card-action">
          <div className="mini-calendar">
            <div className="calendar-item"><span className="dot green"></span> Rahul — Present</div>
            <div className="calendar-item"><span className="dot red"></span> Priya — On Leave</div>
            <div className="calendar-item"><span className="dot green"></span> Amit — Present</div>
          </div>
        </div>
      ),
    },
    {
      id: 'attendance',
      icon: <FiCheckCircle />,
      title: 'Attendance',
      color: 'indigo',
      content: (
        <div className="card-action">
          <div className="attendance-grid">
            <div className="att-item">
              <span className="att-num green">22</span>
              <span className="att-label">Present</span>
            </div>
            <div className="att-item">
              <span className="att-num red">2</span>
              <span className="att-label">Absent</span>
            </div>
            <div className="att-item">
              <span className="att-num yellow">3</span>
              <span className="att-label">Leave</span>
            </div>
          </div>
          <div className="attendance-bar">
            <div className="att-fill" style={{ width: '81%' }}></div>
          </div>
          <span className="att-percent">81% Attendance</span>
        </div>
      ),
    },
    {
      id: 'status',
      icon: <FiActivity />,
      title: 'Status',
      color: 'cyan',
      content: (
        <div className="card-action">
          <div className={`status-badge ${status.color}`}>
            <span className="status-dot"></span>
            {status.label}
          </div>
          <div className="status-timeline">
            <div className="st-item">9:58 AM — Logged in</div>
            <div className="st-item">1:00 PM — Break</div>
            <div className="st-item">1:30 PM — Resumed</div>
          </div>
        </div>
      ),
    },
    {
      id: 'guidebook',
      icon: <FiBook />,
      title: 'Employee Guidebook',
      color: 'orange',
      content: (
        <div className="card-action">
          <button className="action-btn orange" onClick={() => setShowGuidebook(!showGuidebook)}>
            <FiBook /> {showGuidebook ? 'Close' : 'Open'} Guidebook
          </button>
        </div>
      ),
    },
  ]

  return (
    <>
      {/* Notification Toasts */}
      <div className="notification-container">
        {notifications.map(n => (
          <div key={n.id} className="notification-toast">{n.msg}</div>
        ))}
      </div>

      {/* Leave Request Modal */}
      {showLeaveForm && (
        <div className="modal-overlay" onClick={() => setShowLeaveForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Request Time Off</h3>
            <form onSubmit={handleLeaveSubmit}>
              <div className="form-group">
                <label>Leave Type</label>
                <select value={leaveForm.type} onChange={e => setLeaveForm({ ...leaveForm, type: e.target.value })}>
                  <option>Casual Leave</option>
                  <option>Sick Leave</option>
                  <option>Earned Leave</option>
                  <option>Half Day</option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>From</label>
                  <input type="date" required value={leaveForm.from} onChange={e => setLeaveForm({ ...leaveForm, from: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>To</label>
                  <input type="date" required value={leaveForm.to} onChange={e => setLeaveForm({ ...leaveForm, to: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea rows="3" required placeholder="Enter reason for leave..." value={leaveForm.reason} onChange={e => setLeaveForm({ ...leaveForm, reason: e.target.value })}></textarea>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowLeaveForm(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Guidebook Modal */}
      {showGuidebook && (
        <div className="modal-overlay" onClick={() => setShowGuidebook(false)}>
          <div className="modal-content guidebook" onClick={e => e.stopPropagation()}>
            <h3>Employee Guidebook</h3>
            <p className="guidebook-subtitle">Ralakde Automation — Company Policies</p>
            <div className="guidebook-sections">
              <div className="gb-section">
                <h4>Working Hours</h4>
                <p>Mon–Fri: 10:00 AM – 7:00 PM | Sat: 9:00 AM – 2:00 PM | Sun: Off</p>
              </div>
              <div className="gb-section">
                <h4>Leave Policy</h4>
                <p>12 Casual Leaves, 10 Sick Leaves, 15 Earned Leaves per year. Apply 3 days in advance for planned leaves.</p>
              </div>
              <div className="gb-section">
                <h4>Dress Code</h4>
                <p>Business casual on weekdays. Casual attire on Saturdays.</p>
              </div>
              <div className="gb-section">
                <h4>Code of Conduct</h4>
                <p>Maintain professionalism, respect deadlines, collaborate effectively, and follow security guidelines.</p>
              </div>
            </div>
            <button className="btn-cancel" onClick={() => setShowGuidebook(false)} style={{ marginTop: '16px', width: '100%' }}>Close</button>
          </div>
        </div>
      )}

      {/* Dashboard Cards Grid */}
      <div className="dashboard-grid">
        {cards.map(card => (
          <div key={card.id} className={`dashboard-card card-${card.color}`}>
            <div className="card-header">
              <div className={`card-icon ${card.color}`}>{card.icon}</div>
              <h3>{card.title}</h3>
            </div>
            {card.content}
          </div>
        ))}
      </div>
    </>
  )
}

export default DashboardCards
