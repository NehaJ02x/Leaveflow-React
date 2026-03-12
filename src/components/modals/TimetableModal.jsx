import { FiClock, FiX } from 'react-icons/fi'
import './Modals.css'

const SCHEDULE = [
  { day: 'Monday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Tuesday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Wednesday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Thursday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Friday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Saturday', time: '9:00 AM – 2:00 PM', hours: '5 hrs' },
  { day: 'Sunday', time: 'Off', hours: '—' },
]

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function TimetableModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const today = DAYS[new Date().getDay()]

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <FiClock className="modal-header-icon" />
            <div>
              <h2>Weekly Schedule</h2>
              <p>Ralakde Automation — Working Hours</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>

        <div className="modal-body">
          <div className="timetable-list">
            {SCHEDULE.map(({ day, time, hours }) => (
              <div
                key={day}
                className={`tt-row ${day === today ? 'tt-active' : ''} ${time === 'Off' ? 'tt-off' : ''}`}
              >
                <span className="tt-day">{day}</span>
                <span className="tt-time">{time}</span>
                <span className="tt-hours">{hours}</span>
                {day === today && <span className="tt-badge">Today</span>}
              </div>
            ))}
          </div>

          <div className="tt-summary">
            <div className="tt-summary-item">
              <span className="tt-summary-label">Weekly Hours</span>
              <span className="tt-summary-value">50 hrs</span>
            </div>
            <div className="tt-summary-item">
              <span className="tt-summary-label">Working Days</span>
              <span className="tt-summary-value">6 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TimetableModal
