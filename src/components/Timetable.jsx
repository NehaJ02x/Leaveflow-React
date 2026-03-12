import { FiClock, FiX, FiCalendar } from 'react-icons/fi'
import './Timetable.css'

const SCHEDULE = [
  { day: 'Monday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Tuesday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Wednesday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Thursday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Friday', time: '10:00 AM – 7:00 PM', hours: '9 hrs' },
  { day: 'Saturday', time: '9:00 AM – 2:00 PM', hours: '5 hrs' },
  { day: 'Sunday', time: 'Off', hours: '—' },
]

const DAYS_MAP = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function Timetable({ isOpen, onClose }) {
  const today = DAYS_MAP[new Date().getDay()]
  const todayEntry = SCHEDULE.find(s => s.day === today)

  return (
    <>
      {/* Today's Schedule Card - always visible */}
      <div className="today-schedule-card">
        <div className="today-schedule-header">
          <FiCalendar className="schedule-icon" />
          <h3>Today's Schedule</h3>
        </div>
        <div className="today-schedule-content">
          <span className="today-day">{today}</span>
          <span className="today-time">{todayEntry.time}</span>
          {todayEntry.time !== 'Off' && (
            <span className="today-hours">{todayEntry.hours}</span>
          )}
        </div>
      </div>

      {/* Full Timetable Modal */}
      {isOpen && (
        <div className="timetable-overlay" onClick={onClose}>
          <div className="timetable-modal" onClick={e => e.stopPropagation()}>
            <div className="timetable-header">
              <div className="timetable-title">
                <FiClock />
                <h2>Weekly Schedule</h2>
              </div>
              <button className="timetable-close" onClick={onClose}>
                <FiX />
              </button>
            </div>
            <p className="timetable-subtitle">Ralakde Automation — Working Hours</p>
            <div className="timetable-list">
              {SCHEDULE.map(({ day, time, hours }) => (
                <div
                  key={day}
                  className={`timetable-row ${day === today ? 'active' : ''} ${time === 'Off' ? 'off' : ''}`}
                >
                  <span className="timetable-day">{day}</span>
                  <span className="timetable-time">{time}</span>
                  <span className="timetable-hours">{hours}</span>
                  {day === today && <span className="today-badge">Today</span>}
                </div>
              ))}
            </div>
            <div className="timetable-footer">
              <p>Total weekly hours: <strong>50 hours</strong></p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Timetable
