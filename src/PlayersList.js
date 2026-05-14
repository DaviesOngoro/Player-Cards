import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Player from './Player';
import players from './players';

const sectionStyle = {
  paddingTop: '2rem',
  paddingBottom: '2rem',
};

function PlayersList() {
  return (
    <Container fluid="md" style={sectionStyle}>
      <Row className="g-4">
        {players.map((player) => (
          <Col key={player.name} xs={12} sm={6} lg={3}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
