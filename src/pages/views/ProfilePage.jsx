import { useApp } from '../../context/AppContext'
import Card from '../../components/ui/Card'
import { FiUser, FiMail, FiPhone, FiBriefcase, FiMapPin, FiCalendar, FiAward, FiEdit } from 'react-icons/fi'
import './Views.css'

function ProfilePage() {
  const { state } = useApp()
  const { user, attendance, leaveBalance } = state

  return (
    <div className="view-page">
      <div className="view-header">
        <h1>My Profile</h1>
        <p>View and manage your profile details</p>
      </div>

      {/* Profile Hero */}
      <div className="profile-hero">
        <div className="profile-hero-avatar">{user.name.charAt(0)}</div>
        <div className="profile-hero-info">
          <h2>{user.name}</h2>
          <span className="profile-hero-role">{user.role}</span>
          <span className="profile-hero-dept">{user.department} Department</span>
        </div>
        <button className="view-primary-btn small"><FiEdit /> Edit Profile</button>
      </div>

      <div className="profile-grid">
        {/* Details */}
        <Card>
          <Card.Header icon={<FiUser />} title="Personal Details" />
          <Card.Body>
            <div className="profile-details-list">
              {[
                { icon: <FiMail />, label: 'Email', value: user.email },
                { icon: <FiPhone />, label: 'Phone', value: user.phone },
                { icon: <FiBriefcase />, label: 'Department', value: user.department },
                { icon: <FiMapPin />, label: 'Location', value: user.location },
                { icon: <FiCalendar />, label: 'Joined', value: user.joinedDate },
              ].map((item, i) => (
                <div key={i} className="profile-detail-row">
                  <span className="profile-detail-icon">{item.icon}</span>
                  <div>
                    <span className="profile-detail-label">{item.label}</span>
                    <span className="profile-detail-value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        {/* Quick Stats */}
        <div className="profile-stats-col">
          <Card color="indigo">
            <Card.Header icon={<FiAward />} title="Quick Stats" />
            <Card.Body>
              <div className="profile-quick-stats">
                <div className="pq-stat">
                  <span className="pq-num">{attendance.monthly.present}</span>
                  <span className="pq-label">Days Present</span>
                </div>
                <div className="pq-stat">
                  <span className="pq-num">{Math.round((attendance.monthly.present / attendance.monthly.total) * 100)}%</span>
                  <span className="pq-label">Attendance</span>
                </div>
                <div className="pq-stat">
                  <span className="pq-num">{leaveBalance.casual.remaining + leaveBalance.sick.remaining + leaveBalance.earned.remaining}</span>
                  <span className="pq-label">Leaves Left</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
