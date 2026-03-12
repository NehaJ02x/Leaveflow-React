import { useApp } from '../../context/AppContext'
import { useTimer } from '../../hooks/useTimer'
import ClockCard from '../../components/cards/ClockCard'
import Card from '../../components/ui/Card'
import { FiClock, FiTrendingUp } from 'react-icons/fi'
import './Views.css'

function TimeTrackingPage() {
  const { state } = useApp()
  const { formatted, breakFormatted, workSeconds } = useTimer()
  const progress = Math.min((workSeconds / (9 * 3600)) * 100, 100)

  const weekData = [
    { day: 'Mon', hours: 8.5 },
    { day: 'Tue', hours: 9.0 },
    { day: 'Wed', hours: 7.5 },
    { day: 'Thu', hours: 0 },
    { day: 'Fri', hours: 0 },
    { day: 'Sat', hours: 0 },
  ]

  return (
    <div className="view-page">
      <div className="view-header">
        <h1>Time Tracking</h1>
        <p>Track your daily working hours and breaks</p>
      </div>

      {/* Clock In / Out */}
      <ClockCard />

      {/* Big Timer */}
      <Card color="blue">
        <Card.Header icon={<FiClock />} title="Today's Timer" badge={
          state.clock.status === 'working' ? { text: 'Running', type: 'success' } :
          state.clock.status === 'break' ? { text: 'On Break', type: 'warning' } :
          { text: 'Stopped', type: 'default' }
        } />
        <Card.Body>
          <div className="big-timer">
            <span className={`big-timer-value ${state.clock.status === 'working' ? 'active' : ''}`}>
              {formatted}
            </span>
            <div className="big-timer-progress">
              <div className="big-timer-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="big-timer-meta">
              <span>{Math.round(progress)}% of 9 hour workday</span>
              <span>Break time: {breakFormatted}</span>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Weekly Overview */}
      <Card>
        <Card.Header icon={<FiTrendingUp />} title="This Week" />
        <Card.Body>
          <div className="week-bars">
            {weekData.map((d, i) => (
              <div key={i} className="week-bar-item">
                <div className="week-bar-track">
                  <div
                    className="week-bar-fill"
                    style={{ height: `${(d.hours / 9) * 100}%` }}
                  ></div>
                </div>
                <span className="week-bar-hours">{d.hours > 0 ? `${d.hours}h` : '—'}</span>
                <span className="week-bar-day">{d.day}</span>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default TimeTrackingPage
