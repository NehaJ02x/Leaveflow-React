import { useApp } from '../../context/AppContext'
import Card from '../ui/Card'
import { FiUser, FiMail, FiPhone, FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi'
import './ProfileCard.css'

function ProfileCard() {
  const { state } = useApp()
  const { user } = state

  const details = [
    { icon: <FiMail />, value: user.email },
    { icon: <FiPhone />, value: user.phone },
    { icon: <FiBriefcase />, value: user.department },
    { icon: <FiMapPin />, value: user.location },
    { icon: <FiCalendar />, value: `Joined: ${user.joinedDate}` },
  ]

  return (
    <Card>
      <div className="profile-card-top">
        <div className="profile-card-avatar">
          <FiUser />
        </div>
        <div className="profile-card-identity">
          <h3>{user.name}</h3>
          <span className="profile-card-role">{user.role}</span>
        </div>
      </div>
      <div className="profile-card-details">
        {details.map((d, i) => (
          <div key={i} className="profile-detail-row">
            <span className="profile-detail-icon">{d.icon}</span>
            <span>{d.value}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ProfileCard
