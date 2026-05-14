import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

const cardShellStyle = {
  maxWidth: '22rem',
  marginBottom: '1.25rem',
  boxShadow: '0 0.35rem 1rem rgba(0, 0, 0, 0.12)',
  borderRadius: '0.75rem',
  overflow: 'hidden',
};

const titleStyle = {
  fontWeight: 700,
  letterSpacing: '0.02em',
};

const subtitleStyle = {
  opacity: 0.85,
  fontSize: '0.95rem',
};

const metaRowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.35rem 0.75rem',
  marginTop: '0.5rem',
};

const metaBadgeStyle = {
  backgroundColor: 'rgba(13, 110, 253, 0.08)',
  color: '#0d6efd',
  borderRadius: '999px',
  padding: '0.15rem 0.65rem',
  fontSize: '0.8rem',
  fontWeight: 600,
};

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  imageUrl,
}) {
  return (
    <Card style={cardShellStyle}>
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={`Portrait of ${name}`}
        style={{ objectFit: 'cover', maxHeight: '220px' }}
      />
      <Card.Body>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted" style={subtitleStyle}>
          {team}
        </Card.Subtitle>
        <div style={metaRowStyle}>
          <span style={metaBadgeStyle}>#{jerseyNumber}</span>
          <span style={metaBadgeStyle}>{nationality}</span>
          <span style={metaBadgeStyle}>{age} yrs</span>
        </div>
      </Card.Body>
      <ListGroup variant="flush">
        <ListGroup.Item>
          <strong>Team:</strong> {team}
        </ListGroup.Item>
        <ListGroup.Item>
          <strong>Nationality:</strong> {nationality}
        </ListGroup.Item>
        <ListGroup.Item>
          <strong>Jersey:</strong> {jerseyNumber}
        </ListGroup.Item>
        <ListGroup.Item>
          <strong>Age:</strong> {age}
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
}

Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Free Agent',
  nationality: 'International',
  jerseyNumber: 0,
  age: 0,
  imageUrl: 'https://picsum.photos/seed/placeholderplayer/480/320',
};

export default Player;
