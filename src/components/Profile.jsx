import { FiUser, FiMail, FiPhone, FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi'
import './Profile.css'

function Profile() {
  return (
    <div className="profile-card">
      <div className="profile-card-header">
        <div className="profile-card-avatar">
          <FiUser />
        </div>
        <div className="profile-card-info">
          <h3>Neha Jha</h3>
          <span className="profile-designation">Software Developer Intern</span>
        </div>
      </div>
      <div className="profile-details">
        <div className="profile-detail-item">
          <FiMail /> neha.sharma@ralakde.com
        </div>
        <div className="profile-detail-item">
          <FiPhone /> +91 98765 43210
        </div>
        <div className="profile-detail-item">
          <FiBriefcase /> Engineering Department
        </div>
        <div className="profile-detail-item">
          <FiMapPin /> Ralakde Automation, India
        </div>
        <div className="profile-detail-item">
          <FiCalendar /> Joined: Jan 2026
        </div>
      </div>
    </div>
  )
}

export default Profile
