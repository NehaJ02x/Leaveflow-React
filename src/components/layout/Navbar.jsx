import { useState, useEffect, useRef } from 'react'
import { useApp } from '../../context/AppContext'
import { FiUser, FiSettings, FiLogOut, FiChevronDown, FiMoon, FiSun, FiClock, FiBell, FiMenu } from 'react-icons/fi'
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

function Navbar({ onViewTimetable, onToggleSidebar, onPageChange }) {
  const { state, dispatch } = useApp()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showDropdown, setShowDropdown] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const dropdownRef = useRef(null)
  const notifRef = useRef(null)

  const today = DAYS[currentTime.getDay()]
  const todaySchedule = SCHEDULE[today]

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowDropdown(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const formatTime = (date) =>
    date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })

  const pendingLeaves = state.leaveRequests.filter(l => l.status === 'pending').length

  return (
    <nav className="nav">
      <div className="nav-left">
        <button className="nav-menu-btn" onClick={onToggleSidebar} title="Open menu">
          <FiMenu />
        </button>
        <button className="nav-logo" onClick={onToggleSidebar}>
          <span className="nav-logo-icon">LF</span>
          <div className="nav-logo-text">
            <h1>LeaveFlow</h1>
            <span>Ralakde Automation</span>
          </div>
        </button>
      </div>

      <div className="nav-center">
        <div className="nav-schedule">
          <FiClock className="nav-clock-icon" />
          <div className="nav-schedule-info">
            <span className="nav-live-time">{formatTime(currentTime)}</span>
            <span className="nav-today">{today}: {todaySchedule}</span>
          </div>
          <button className="nav-btn-timetable" onClick={onViewTimetable}>
            View Full Timetable
          </button>
        </div>
      </div>

      <div className="nav-right">
        <button
          className="nav-icon-btn"
          onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
          title="Toggle theme"
        >
          {state.darkMode ? <FiSun /> : <FiMoon />}
        </button>

        <div className="nav-notif-wrapper" ref={notifRef}>
          <button className="nav-icon-btn" onClick={() => setShowNotifications(!showNotifications)}>
            <FiBell />
            {pendingLeaves > 0 && <span className="nav-notif-badge">{pendingLeaves}</span>}
          </button>
          {showNotifications && (
            <div className="nav-dropdown nav-notif-dropdown">
              <div className="nav-dropdown-header">Notifications</div>
              {pendingLeaves > 0 ? (
                <div className="nav-dropdown-item">
                  {pendingLeaves} leave request(s) pending approval
                </div>
              ) : (
                <div className="nav-dropdown-item nav-dropdown-empty">No new notifications</div>
              )}
            </div>
          )}
        </div>

        <div className="nav-profile-wrapper" ref={dropdownRef}>
          <button className="nav-profile-trigger" onClick={() => setShowDropdown(!showDropdown)}>
            <div className="nav-avatar">
              <FiUser />
            </div>
            <div className="nav-profile-text">
              <span className="nav-profile-name">{state.user.name}</span>
              <span className="nav-profile-role">{state.user.role}</span>
            </div>
            <FiChevronDown className={`nav-chevron ${showDropdown ? 'open' : ''}`} />
          </button>

          {showDropdown && (
            <div className="nav-dropdown">
              <div className="nav-dropdown-header">
                <strong>{state.user.name}</strong>
                <span>{state.user.email}</span>
              </div>
              <button className="nav-dropdown-item" onClick={() => { onPageChange('profile'); setShowDropdown(false); }}>
                <FiUser /> View Profile
              </button>
              <button className="nav-dropdown-item" onClick={() => { onPageChange('settings'); setShowDropdown(false); }}>
                <FiSettings /> Settings
              </button>
              <hr className="nav-dropdown-divider" />
              <button className="nav-dropdown-item nav-dropdown-danger"><FiLogOut /> Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
