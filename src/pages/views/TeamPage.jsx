import { useApp } from '../../context/AppContext'
import Card from '../../components/ui/Card'
import { FiUsers, FiMail } from 'react-icons/fi'
import './Views.css'

const STATUS_CONFIG = {
  present: { label: 'Present', class: 'chip-green' },
  leave: { label: 'On Leave', class: 'chip-red' },
  wfh: { label: 'WFH', class: 'chip-blue' },
}

function TeamPage() {
  const { state } = useApp()
  const presentCount = state.team.filter(t => t.status === 'present').length
  const wfhCount = state.team.filter(t => t.status === 'wfh').length

  return (
    <div className="view-page">
      <div className="view-header">
        <h1>Team</h1>
        <p>View your team members and their status</p>
      </div>

      <div className="view-stats-row">
        <div className="view-stat-card stat-green">
          <FiUsers />
          <div>
            <span className="view-stat-num">{presentCount}</span>
            <span className="view-stat-label">In Office</span>
          </div>
        </div>
        <div className="view-stat-card stat-blue">
          <FiUsers />
          <div>
            <span className="view-stat-num">{wfhCount}</span>
            <span className="view-stat-label">Work From Home</span>
          </div>
        </div>
        <div className="view-stat-card stat-red">
          <FiUsers />
          <div>
            <span className="view-stat-num">{state.team.filter(t => t.status === 'leave').length}</span>
            <span className="view-stat-label">On Leave</span>
          </div>
        </div>
      </div>

      <Card>
        <Card.Header icon={<FiUsers />} title="Team Members" badge={{ text: `${state.team.length} Total`, type: 'default' }} />
        <Card.Body>
          <div className="team-grid">
            {state.team.map((member, i) => {
              const config = STATUS_CONFIG[member.status]
              return (
                <div key={i} className="team-card">
                  <div className="team-card-avatar">{member.name.charAt(0)}</div>
                  <h4>{member.name}</h4>
                  <span className="team-card-role">{member.role}</span>
                  <span className={`team-card-chip ${config.class}`}>{config.label}</span>
                  <button className="team-card-action"><FiMail /> Message</button>
                </div>
              )
            })}
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default TeamPage
