import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import Navbar from '../components/layout/Navbar'
import Sidebar from '../components/layout/Sidebar'
import TimetableModal from '../components/modals/TimetableModal'
import LeaveRequestModal from '../components/modals/LeaveRequestModal'
import ClockCard from '../components/cards/ClockCard'
import TimerCard from '../components/cards/TimerCard'
import AttendanceCard from '../components/cards/AttendanceCard'
import StatusCard from '../components/cards/StatusCard'
import TeamCalendarCard from '../components/cards/TeamCalendarCard'
import LeaveBalanceCard from '../components/cards/LeaveBalanceCard'
import GuidebookCard from '../components/cards/GuidebookCard'
import AttendanceChart from '../components/charts/AttendanceChart'
import ProfileCard from '../components/profile/ProfileCard'
import Toast from '../components/ui/Toast'
import Loader from '../components/ui/Loader'

// Page Views
import AttendancePage from './views/AttendancePage'
import LeavePage from './views/LeavePage'
import TimeTrackingPage from './views/TimeTrackingPage'
import TeamPage from './views/TeamPage'
import ReportsPage from './views/ReportsPage'
import GuidebookPage from './views/GuidebookPage'
import ProfilePage from './views/ProfilePage'
import SettingsPage from './views/SettingsPage'

import { FiCalendar, FiSun, FiMoon, FiCloudRain, FiZap } from 'react-icons/fi'
import './Dashboard.css'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const SCHEDULE = {
  Monday: '10:00 AM – 7:00 PM',
  Tuesday: '10:00 AM – 7:00 PM',
  Wednesday: '10:00 AM – 7:00 PM',
  Thursday: '10:00 AM – 7:00 PM',
  Friday: '10:00 AM – 7:00 PM',
  Saturday: '9:00 AM – 2:00 PM',
  Sunday: 'Off',
}

function Dashboard() {
  const { state } = useApp()
  const [showTimetable, setShowTimetable] = useState(false)
  const [showLeaveModal, setShowLeaveModal] = useState(false)
  const [showSidebar, setShowSidebar] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [pageLoading, setPageLoading] = useState(true)

  const now = new Date()
  const today = DAYS[now.getDay()]
  const hour = now.getHours()

  const getGreeting = () => {
    if (hour < 12) return { text: 'Good Morning', icon: <FiSun />, emoji: 'Rise and shine!' }
    if (hour < 17) return { text: 'Good Afternoon', icon: <FiCloudRain />, emoji: 'Keep up the great work!' }
    return { text: 'Good Evening', icon: <FiMoon />, emoji: 'Wrapping up the day?' }
  }
  const greeting = getGreeting()

  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

  useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const handlePageChange = (page) => {
    setActivePage(page)
  }

  if (pageLoading) {
    return (
      <div className="dashboard-page">
        <Navbar
          onViewTimetable={() => {}}
          onToggleSidebar={() => {}}
          onPageChange={() => {}}
        />
        <Loader text="Loading dashboard..." />
      </div>
    )
  }

  const renderPage = () => {
    switch (activePage) {
      case 'attendance': return <AttendancePage />
      case 'leave': return <LeavePage />
      case 'timetracking': return <TimeTrackingPage />
      case 'team': return <TeamPage />
      case 'reports': return <ReportsPage />
      case 'guidebook': return <GuidebookPage />
      case 'profile': return <ProfilePage />
      case 'settings': return <SettingsPage />
      default: return renderDashboard()
    }
  }

  const renderDashboard = () => (
    <>
      {/* Welcome Hero */}
      <div className="welcome-hero">
        <div className="welcome-hero-bg">
          <div className="hero-blob hero-blob-1"></div>
          <div className="hero-blob hero-blob-2"></div>
          <div className="hero-blob hero-blob-3"></div>
        </div>
        <div className="welcome-hero-content">
          <div className="welcome-left">
            <span className="welcome-greeting-icon">{greeting.icon}</span>
            <div>
              <p className="welcome-label">{greeting.text},</p>
              <h2 className="welcome-name">{state.user.name}</h2>
              <p className="welcome-sub">{greeting.emoji}</p>
            </div>
          </div>
          <div className="welcome-right">
            <div className="welcome-date-chip">
              <FiCalendar />
              <span>{dateStr}</span>
            </div>
            <div className="welcome-stats">
              <div className="welcome-stat">
                <span className="welcome-stat-value">{state.attendance.monthly.present}</span>
                <span className="welcome-stat-label">Days Present</span>
              </div>
              <div className="welcome-stat-divider"></div>
              <div className="welcome-stat">
                <span className="welcome-stat-value">{state.leaveBalance.casual.remaining}</span>
                <span className="welcome-stat-label">Leaves Left</span>
              </div>
              <div className="welcome-stat-divider"></div>
              <div className="welcome-stat">
                <span className="welcome-stat-value">
                  <FiZap className="welcome-streak-icon" /> {state.attendance.monthly.present}
                </span>
                <span className="welcome-stat-label">Day Streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Schedule Strip */}
      <div className="schedule-strip">
        <FiCalendar />
        <span className="schedule-strip-text">
          <strong>{today}</strong>: {SCHEDULE[today]}
        </span>
      </div>

      {/* Clock In / Out / Break Row */}
      <ClockCard />

      {/* Main Cards Grid */}
      <div className="dashboard-grid">
        <TimerCard />
        <AttendanceCard />
        <StatusCard />
        <LeaveBalanceCard onRequestLeave={() => setShowLeaveModal(true)} />
        <TeamCalendarCard />
        <GuidebookCard />
      </div>

      {/* Charts Section */}
      <AttendanceChart />

      {/* Bottom: Profile */}
      <div className="dashboard-bottom-row">
        <ProfileCard />
        <div className="leave-history-card">
          <h3 className="leave-history-title">Recent Leave Requests</h3>
          <div className="leave-history-list">
            {state.leaveRequests.length === 0 ? (
              <p className="leave-history-empty">No leave requests yet</p>
            ) : (
              state.leaveRequests.map(req => (
                <div key={req.id} className="leave-history-item">
                  <div className="leave-history-info">
                    <span className="leave-history-type">{req.type}</span>
                    <span className="leave-history-dates">{req.from} to {req.to}</span>
                  </div>
                  <span className={`leave-history-status status-${req.status}`}>
                    {req.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div className="dashboard-page">
      <Navbar
        onViewTimetable={() => setShowTimetable(true)}
        onToggleSidebar={() => setShowSidebar(true)}
        onPageChange={handlePageChange}
      />
      <Sidebar
        isOpen={showSidebar}
        onClose={() => setShowSidebar(false)}
        activePage={activePage}
        onPageChange={handlePageChange}
      />
      <Toast />
      <TimetableModal isOpen={showTimetable} onClose={() => setShowTimetable(false)} />
      <LeaveRequestModal isOpen={showLeaveModal} onClose={() => setShowLeaveModal(false)} />

      <main className="dashboard-content">
        {renderPage()}
      </main>

      <footer className="dashboard-footer">
        <p>&copy; 2026 Ralakde Automation — LeaveFlow v2.0 | Built with React</p>
      </footer>
    </div>
  )
}

export default Dashboard
