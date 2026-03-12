import { useApp } from '../../context/AppContext'
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi'
import './Toast.css'

const ICONS = {
  success: <FiCheckCircle />,
  error: <FiAlertCircle />,
  warning: <FiAlertCircle />,
  info: <FiInfo />,
}

function Toast() {
  const { state, dispatch } = useApp()

  if (state.toasts.length === 0) return null

  return (
    <div className="toast-container">
      {state.toasts.map(toast => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{ICONS[toast.type] || ICONS.info}</span>
          <span className="toast-message">{toast.message}</span>
          <button
            className="toast-close"
            onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: toast.id })}
          >
            <FiX />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Toast
