import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiLogIn, FiLogOut, FiCoffee, FiPlay, FiSquare } from 'react-icons/fi'
import './Cards.css'

function ClockCard() {
  const { state, dispatch, notify } = useApp()
  const { clock } = state

  const handleClockIn = () => {
    dispatch({ type: 'CLOCK_IN' })
    notify('Clocked in successfully! Have a productive day.', 'success')
  }

  const handleClockOut = () => {
    const hours = Math.floor(clock.workSeconds / 3600)
    const mins = Math.floor((clock.workSeconds % 3600) / 60)
    dispatch({ type: 'CLOCK_OUT' })
    notify(`Clocked out. Total work: ${hours}h ${mins}m`, 'info')
  }

  const handleBreak = () => {
    if (clock.status === 'offline') {
      notify('Please clock in first!', 'warning')
      return
    }
    if (clock.status === 'break') {
      dispatch({ type: 'END_BREAK' })
      notify('Break ended. Back to work!', 'success')
    } else {
      dispatch({ type: 'START_BREAK' })
      notify('Break started. Take a rest!', 'info')
    }
  }

  const clockInTime = clock.clockInTime
    ? new Date(clock.clockInTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    : null

  return (
    <div className="clock-cards-row">
      {/* Clock In */}
      <Card color="green">
        <Card.Header icon={<FiLogIn />} title="Clock In" />
        <Card.Body>
          {clock.status !== 'offline' ? (
            <div className="clock-status-info">
              <span className="clock-status-dot active"></span>
              <span>Clocked in at <strong>{clockInTime}</strong></span>
            </div>
          ) : (
            <button className="action-btn btn-green" onClick={handleClockIn}>
              <FiPlay /> Clock In
            </button>
          )}
        </Card.Body>
      </Card>

      {/* Clock Out */}
      <Card color="red">
        <Card.Header icon={<FiLogOut />} title="Clock Out" />
        <Card.Body>
          {clock.status !== 'offline' ? (
            <button className="action-btn btn-red" onClick={handleClockOut}>
              <FiSquare /> Clock Out
            </button>
          ) : (
            <div className="clock-status-info muted">
              <span>Not clocked in</span>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Break */}
      <Card color="yellow">
        <Card.Header
          icon={<FiCoffee />}
          title="Break"
          badge={clock.status === 'break' ? { text: 'On Break', type: 'warning' } : null}
        />
        <Card.Body>
          <button
            className={`action-btn ${clock.status === 'break' ? 'btn-yellow' : 'btn-outline'}`}
            onClick={handleBreak}
          >
            <FiCoffee /> {clock.status === 'break' ? 'End Break' : 'Start Break'}
          </button>
        </Card.Body>
      </Card>
    </div>
  )
}

export default ClockCard
