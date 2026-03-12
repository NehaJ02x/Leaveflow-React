import { useApp } from '../../context/AppContext'
import AttendanceChart from '../../components/charts/AttendanceChart'
import Card from '../../components/ui/Card'
import { FiCheckCircle, FiTrendingUp, FiAward } from 'react-icons/fi'
import './Views.css'

function AttendancePage() {
  const { state } = useApp()
  const { monthly, history } = state.attendance
  const percentage = Math.round((monthly.present / monthly.total) * 100)

  return (
    <div className="view-page">
      <div className="view-header">
        <h1>Attendance</h1>
        <p>Track your monthly attendance and performance</p>
      </div>

      {/* Summary Cards */}
      <div className="view-stats-row">
        <div className="view-stat-card stat-green">
          <FiCheckCircle />
          <div>
            <span className="view-stat-num">{monthly.present}</span>
            <span className="view-stat-label">Present Days</span>
          </div>
        </div>
        <div className="view-stat-card stat-red">
          <FiCheckCircle />
          <div>
            <span className="view-stat-num">{monthly.absent}</span>
            <span className="view-stat-label">Absent Days</span>
          </div>
        </div>
        <div className="view-stat-card stat-yellow">
          <FiCheckCircle />
          <div>
            <span className="view-stat-num">{monthly.leave}</span>
            <span className="view-stat-label">Leave Days</span>
          </div>
        </div>
        <div className="view-stat-card stat-blue">
          <FiAward />
          <div>
            <span className="view-stat-num">{percentage}%</span>
            <span className="view-stat-label">This Month</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <AttendanceChart />

      {/* Monthly Breakdown */}
      <Card>
        <Card.Header icon={<FiTrendingUp />} title="Monthly Breakdown" />
        <Card.Body>
          <div className="att-table">
            <div className="att-table-header">
              <span>Month</span>
              <span>Present</span>
              <span>Absent</span>
              <span>Leave</span>
              <span>Rate</span>
            </div>
            {history.map((m, i) => (
              <div key={i} className="att-table-row">
                <span className="att-table-month">{m.month}</span>
                <span className="att-table-val green">{m.present}</span>
                <span className="att-table-val red">{m.absent}</span>
                <span className="att-table-val yellow">{m.leave}</span>
                <span className="att-table-rate">
                  <div className="mini-bar">
                    <div className="mini-bar-fill" style={{ width: `${(m.present / m.total) * 100}%` }}></div>
                  </div>
                  {Math.round((m.present / m.total) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default AttendancePage
