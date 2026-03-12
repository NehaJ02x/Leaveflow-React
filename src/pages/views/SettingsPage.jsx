import { useApp } from '../../context/AppContext'
import Card from '../../components/ui/Card'
import { FiSettings, FiMoon, FiSun, FiBell, FiGlobe } from 'react-icons/fi'
import './Views.css'

function SettingsPage() {
  const { state, dispatch } = useApp()

  return (
    <div className="view-page">
      <div className="view-header">
        <h1>Settings</h1>
        <p>Customize your LeaveFlow experience</p>
      </div>

      <Card>
        <Card.Header icon={<FiSettings />} title="Preferences" />
        <Card.Body>
          <div className="settings-list">
            <div className="settings-item">
              <div className="settings-item-left">
                {state.darkMode ? <FiMoon /> : <FiSun />}
                <div>
                  <span className="settings-item-title">Dark Mode</span>
                  <span className="settings-item-desc">Switch between light and dark theme</span>
                </div>
              </div>
              <button
                className={`settings-toggle ${state.darkMode ? 'active' : ''}`}
                onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
              >
                <span className="settings-toggle-dot"></span>
              </button>
            </div>

            <div className="settings-item">
              <div className="settings-item-left">
                <FiBell />
                <div>
                  <span className="settings-item-title">Notifications</span>
                  <span className="settings-item-desc">Receive alerts for leave approvals and updates</span>
                </div>
              </div>
              <button className="settings-toggle active">
                <span className="settings-toggle-dot"></span>
              </button>
            </div>

            <div className="settings-item">
              <div className="settings-item-left">
                <FiGlobe />
                <div>
                  <span className="settings-item-title">Language</span>
                  <span className="settings-item-desc">English (India)</span>
                </div>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default SettingsPage
