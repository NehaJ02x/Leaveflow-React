import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiUsers } from 'react-icons/fi'
import './Cards.css'

const STATUS_CONFIG = {
  present: { label: 'Present', color: 'green', dot: '#16a34a' },
  leave: { label: 'On Leave', color: 'red', dot: '#dc2626' },
  wfh: { label: 'WFH', color: 'blue', dot: '#2563eb' },
}

function TeamCalendarCard() {
  const { state } = useApp()

  return (
    <Card color="teal">
      <Card.Header
        icon={<FiUsers />}
        title="Team Calendar"
        badge={{ text: `${state.team.filter(t => t.status === 'present').length}/${state.team.length} In`, type: 'default' }}
      />
      <Card.Body>
        <div className="team-list">
          {state.team.map((member, i) => {
            const config = STATUS_CONFIG[member.status]
            return (
              <div key={i} className="team-member">
                <div className="team-member-avatar">{member.name.charAt(0)}</div>
                <div className="team-member-info">
                  <span className="team-member-name">{member.name}</span>
                  <span className="team-member-role">{member.role}</span>
                </div>
                <span className={`team-member-status team-status-${config.color}`}>
                  {config.label}
                </span>
              </div>
            )
          })}
        </div>
      </Card.Body>
    </Card>
  )
}

export default TeamCalendarCard
