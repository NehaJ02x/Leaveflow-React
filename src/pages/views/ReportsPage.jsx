import { useApp } from '../../context/AppContext'
import AttendanceChart from '../../components/charts/AttendanceChart'
import Card from '../../components/ui/Card'
import { FiBarChart2, FiDownload } from 'react-icons/fi'
import './Views.css'

function ReportsPage() {
  const { state } = useApp()
  const { monthly } = state.attendance

  return (
    <div className="view-page">
      <div className="view-header">
        <div>
          <h1>Reports</h1>
          <p>View analytics and download reports</p>
        </div>
        <button className="view-primary-btn">
          <FiDownload /> Export Report
        </button>
      </div>

      <div className="view-stats-row">
        <div className="view-stat-card stat-blue">
          <FiBarChart2 />
          <div>
            <span className="view-stat-num">{Math.round((monthly.present / monthly.total) * 100)}%</span>
            <span className="view-stat-label">Attendance Rate</span>
          </div>
        </div>
        <div className="view-stat-card stat-green">
          <FiBarChart2 />
          <div>
            <span className="view-stat-num">{monthly.total}</span>
            <span className="view-stat-label">Working Days</span>
          </div>
        </div>
        <div className="view-stat-card stat-purple">
          <FiBarChart2 />
          <div>
            <span className="view-stat-num">{state.leaveRequests.length}</span>
            <span className="view-stat-label">Leave Requests</span>
          </div>
        </div>
      </div>

      <AttendanceChart />

      <Card>
        <Card.Header icon={<FiBarChart2 />} title="Summary" />
        <Card.Body>
          <p className="view-text">
            This month you have maintained <strong>{Math.round((monthly.present / monthly.total) * 100)}%</strong> attendance
            with <strong>{monthly.present}</strong> present days out of <strong>{monthly.total}</strong> working days.
            You have <strong>{state.leaveBalance.casual.remaining + state.leaveBalance.sick.remaining + state.leaveBalance.earned.remaining}</strong> total leaves remaining.
          </p>
        </Card.Body>
      </Card>
    </div>
  )
}

export default ReportsPage
