import { useState, useEffect, useRef } from 'react'
import { FiUser, FiSettings, FiLogOut, FiChevronDown, FiMoon, FiSun, FiClock } from 'react-icons/fi'
import './Navbar.css'

const SCHEDULE = {
  Monday: '10:00 AM – 7:00 PM',
  Tuesday: '10:00 AM – 7:00 PM',
  Wednesday: '10:00 AM – 7:00 PM',
  Thursday: '10:00 AM – 7:00 PM',
  Friday: '10:00 AM – 7:00 PM',
  Saturday: '9:00 AM – 2:00 PM',
  Sunday: 'Off',
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function Navbar({ darkMode, toggleDarkMode, onViewTimetable }) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const today = DAYS[currentTime.getDay()]
  const todaySchedule = SCHEDULE[today]

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">
          <span className="logo-icon">LF</span>
          <div className="logo-text">
            <h1>LeaveFlow</h1>
            <span className="company-name">Ralakde Automation</span>
          </div>
        </div>
      </div>

      <div className="navbar-center">
        <div className="today-info">
          <FiClock className="clock-icon" />
          <div className="today-details">
            <span className="live-clock">{formatTime(currentTime)}</span>
            <span className="today-schedule">
              {today}: {todaySchedule}
            </span>
          </div>
          <button className="btn-timetable" onClick={onViewTimetable}>
            View Full Timetable
          </button>
        </div>
      </div>

      <div className="navbar-right">
        <button className="theme-toggle" onClick={toggleDarkMode} title="Toggle theme">
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

        <div className="profile-section" ref={dropdownRef}>
          <button
            className="profile-trigger"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="profile-avatar">
              <FiUser />
            </div>
            <div className="profile-info">
              <span className="profile-name">Neha Jha</span>
              <span className="profile-role">Software Developer Intern</span>
            </div>
            <FiChevronDown className={`chevron ${showDropdown ? 'open' : ''}`} />
          </button>

          {showDropdown && (
            <div className="profile-dropdown">
              <button className="dropdown-item">
                <FiUser /> View Profile
              </button>
              <button className="dropdown-item">
                <FiSettings /> Settings
              </button>
              <hr className="dropdown-divider" />
              <button className="dropdown-item logout">
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
