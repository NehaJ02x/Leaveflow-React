import { useTimer } from '../../hooks/useTimer'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiClock } from 'react-icons/fi'
import './Cards.css'

function TimerCard() {
  const { state } = useApp()
  const { formatted, breakFormatted, isRunning } = useTimer()
  const { clock } = state

  const progress = Math.min((clock.workSeconds / (9 * 3600)) * 100, 100)

  return (
    <Card color="blue">
      <Card.Header
        icon={<FiClock />}
        title="Time Tracking"
        badge={
          isRunning
            ? { text: 'Live', type: 'success' }
            : clock.status === 'break'
            ? { text: 'Paused', type: 'warning' }
            : null
        }
      />
      <Card.Body>
        <div className="timer-display-large">
          <span className={`timer-value ${isRunning ? 'running' : ''}`}>{formatted}</span>
          <span className="timer-label">Working Hours</span>
        </div>

        <div className="timer-progress-bar">
          <div className="timer-progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="timer-meta">
          <span>{Math.round(progress)}% of 9hr day</span>
          <span>Break: {breakFormatted}</span>
        </div>
      </Card.Body>
    </Card>
  )
}

export default TimerCard
