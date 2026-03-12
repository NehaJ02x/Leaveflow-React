import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiActivity } from 'react-icons/fi'
import './Cards.css'

function StatusCard() {
  const { state } = useApp()
  const { clock } = state
  const [timeline, setTimeline] = useState([])

  useEffect(() => {
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    if (clock.status === 'working' && clock.clockInTime) {
      const entries = [{ time: new Date(clock.clockInTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }), action: 'Clocked In', type: 'success' }]
      if (clock.totalBreakSeconds > 0) {
        entries.push({ time: now, action: 'Break Taken', type: 'warning' })
      }
      setTimeline(entries)
    } else if (clock.status === 'break') {
      setTimeline(prev => {
        if (prev.some(e => e.action === 'Break Started')) return prev
        return [...prev, { time: now, action: 'Break Started', type: 'warning' }]
      })
    } else if (clock.status === 'offline' && clock.clockOutTime) {
      setTimeline(prev => [...prev, { time: new Date(clock.clockOutTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }), action: 'Clocked Out', type: 'danger' }])
    }
  }, [clock.status, clock.clockInTime, clock.clockOutTime, clock.totalBreakSeconds])

  const statusConfig = {
    working: { label: 'Working', className: 'status-working' },
    break: { label: 'On Break', className: 'status-break' },
    offline: { label: 'Offline', className: 'status-offline' },
  }

  const current = statusConfig[clock.status]

  return (
    <Card color="cyan">
      <Card.Header icon={<FiActivity />} title="Status" />
      <Card.Body>
        <div className={`status-indicator ${current.className}`}>
          <span className="status-pulse-dot"></span>
          {current.label}
        </div>

        {timeline.length > 0 && (
          <div className="status-timeline">
            {timeline.map((entry, i) => (
              <div key={i} className={`timeline-entry timeline-${entry.type}`}>
                <span className="timeline-dot"></span>
                <div className="timeline-content">
                  <span className="timeline-action">{entry.action}</span>
                  <span className="timeline-time">{entry.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  )
}

export default StatusCard
