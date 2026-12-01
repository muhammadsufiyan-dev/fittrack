import { useState } from 'react'
import Modal from '../ui/Modal'
import { flagReasons, reportContent } from '../../services/communityService'

function ReportModal({ target, title = 'Report', onClose }) {
  const [reason, setReason] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!reason) {
      setError('Choose a reason first')
      return
    }

    setBusy(true)
    setError('')
    try {
      await reportContent({ ...target, reason, details: details.trim() })
      setSent(true)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  if (sent) {
    return (
      <Modal title={title} onClose={onClose}>
        <div className="form-body text-center py-4">
          <i className="bi bi-check-circle-fill report-done"></i>
          <h3 className="h5 fw-bold mt-2">Thanks for telling us</h3>
          <p className="text-secondary mb-0">Our team will look at this report and take action if it breaks the community rules.</p>
        </div>
        <div className="form-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form className="form-shell" onSubmit={handleSubmit} noValidate>
        <div className="form-body">
          <div className="form-section">Why are you reporting this?</div>
          <div className="report-reasons">
            {flagReasons.map((item) => (
              <label key={item.key} className={`report-reason ${reason === item.key ? 'active' : ''}`}>
                <input type="radio" name="reason" value={item.key} checked={reason === item.key} onChange={() => setReason(item.key)} />
                {item.label}
              </label>
            ))}
          </div>

          <label htmlFor="details" className="form-label mt-3">
            More details (optional)
          </label>
          <textarea
            id="details"
            rows="3"
            maxLength="500"
            className="form-control"
            value={details}
            onChange={(event) => setDetails(event.target.value)}
          ></textarea>

          {error && <div className="text-danger small mt-2">{error}</div>}
        </div>

        <div className="form-footer">
          <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-danger" disabled={busy}>
            <i className="bi bi-flag me-1"></i>Send report
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default ReportModal
