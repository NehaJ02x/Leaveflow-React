import './Card.css'

function Card({ children, className = '', color, onClick, loading }) {
  return (
    <div
      className={`ui-card ${color ? `card-accent-${color}` : ''} ${onClick ? 'clickable' : ''} ${className}`}
      onClick={onClick}
    >
      {loading ? (
        <div className="card-loading">
          <div className="card-spinner"></div>
        </div>
      ) : (
        children
      )}
    </div>
  )
}

function CardHeader({ icon, title, badge }) {
  return (
    <div className="ui-card-header">
      {icon && <div className="ui-card-icon">{icon}</div>}
      <h3 className="ui-card-title">{title}</h3>
      {badge && <span className={`ui-card-badge badge-${badge.type || 'default'}`}>{badge.text}</span>}
    </div>
  )
}

function CardBody({ children }) {
  return <div className="ui-card-body">{children}</div>
}

Card.Header = CardHeader
Card.Body = CardBody

export default Card
