import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { FiX, FiCalendar, FiSend } from 'react-icons/fi'
import './Modals.css'

function LeaveRequestModal({ isOpen, onClose }) {
  const { dispatch, notify } = useApp()
  const [form, setForm] = useState({ type: 'Casual Leave', from: '', to: '', reason: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (!isOpen) return null

  const validate = () => {
    const newErrors = {}
    if (!form.from) newErrors.from = 'Start date is required'
    if (!form.to) newErrors.to = 'End date is required'
    if (form.from && form.to && new Date(form.to) < new Date(form.from)) {
      newErrors.to = 'End date must be after start date'
    }
    if (!form.reason.trim()) newErrors.reason = 'Reason is required'
    if (form.reason.trim().length > 0 && form.reason.trim().length < 10) {
      newErrors.reason = 'Please provide a more detailed reason (min 10 characters)'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))

    dispatch({
      type: 'ADD_LEAVE_REQUEST',
      payload: { type: form.type, from: form.from, to: form.to, reason: form.reason },
    })
    notify('Leave request submitted successfully!', 'success')
    setSubmitting(false)
    setForm({ type: 'Casual Leave', from: '', to: '', reason: '' })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <FiCalendar className="modal-header-icon" />
            <div>
              <h2>Request Time Off</h2>
              <p>Submit a leave request for approval</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Leave Type</label>
            <select value={form.type} onChange={e => handleChange('type', e.target.value)}>
              <option>Casual Leave</option>
              <option>Sick Leave</option>
              <option>Earned Leave</option>
              <option>Half Day</option>
              <option>Work From Home</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>From Date</label>
              <input
                type="date"
                value={form.from}
                onChange={e => handleChange('from', e.target.value)}
                className={errors.from ? 'input-error' : ''}
              />
              {errors.from && <span className="form-error">{errors.from}</span>}
            </div>
            <div className="form-group">
              <label>To Date</label>
              <input
                type="date"
                value={form.to}
                onChange={e => handleChange('to', e.target.value)}
                className={errors.to ? 'input-error' : ''}
              />
              {errors.to && <span className="form-error">{errors.to}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Reason</label>
            <textarea
              rows="3"
              placeholder="Describe the reason for your leave..."
              value={form.reason}
              onChange={e => handleChange('reason', e.target.value)}
              className={errors.reason ? 'input-error' : ''}
            ></textarea>
            {errors.reason && <span className="form-error">{errors.reason}</span>}
          </div>

          <div className="modal-footer">
            <button type="button" className="modal-btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="modal-btn-submit" disabled={submitting}>
              {submitting ? (
                <span className="btn-loading"><span className="btn-spinner"></span> Submitting...</span>
              ) : (
                <><FiSend /> Submit Request</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LeaveRequestModal
