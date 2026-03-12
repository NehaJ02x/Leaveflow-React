import { useState } from 'react'
import Card from '../ui/Card'
import GuidebookModal from '../modals/GuidebookModal'
import { FiBook } from 'react-icons/fi'
import './Cards.css'

function GuidebookCard() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <Card color="orange">
        <Card.Header icon={<FiBook />} title="Employee Guidebook" />
        <Card.Body>
          <p className="card-description">Access company policies, leave rules, and employee handbook.</p>
          <button className="action-btn btn-orange" onClick={() => setShowModal(true)}>
            <FiBook /> Open Guidebook
          </button>
        </Card.Body>
      </Card>
      <GuidebookModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}

export default GuidebookCard
