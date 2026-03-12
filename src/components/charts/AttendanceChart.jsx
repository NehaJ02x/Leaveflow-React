import { useApp } from '../../context/AppContext'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts'
import Card from '../ui/Card'
import { FiTrendingUp } from 'react-icons/fi'
import './AttendanceChart.css'

const PIE_COLORS = ['#10b981', '#ef4444', '#f59e0b']

function AttendanceChart() {
  const { state } = useApp()
  const { history, monthly } = state.attendance

  const barData = history.map(m => ({
    month: m.month,
    Present: m.present,
    Absent: m.absent,
    Leave: m.leave,
  }))

  const pieData = [
    { name: 'Present', value: monthly.present },
    { name: 'Absent', value: monthly.absent },
    { name: 'Leave', value: monthly.leave },
  ]

  return (
    <Card className="chart-card">
      <Card.Header icon={<FiTrendingUp />} title="Attendance Overview" />
      <Card.Body>
        <div className="chart-grid">
          <div className="chart-section">
            <h4 className="chart-subtitle">Monthly Trend</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border)',
                    borderRadius: '10px',
                    fontSize: '13px',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Present" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Leave" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-section">
            <h4 className="chart-subtitle">This Month</h4>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border)',
                    borderRadius: '10px',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card.Body>
    </Card>
  )
}

export default AttendanceChart
