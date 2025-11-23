import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import './App.css'
import CountryApp from './components/CountryApp'
import Search from './components/Search'

function App() {

  return (
    <Container fluid className="min-vh-100">

      <Row className="bg-dark text-white h-25 d-flex align-items-center justify-content-center mb-3">
        <Col>
          <h1>Country App</h1>
        </Col>
      </Row>

      <Row className="bg-dark text-white h-100 d-flex align-items-center justify-content-center pt-5">
        <Search />
      </Row>

      <Row className="bg-dark text-white h-100 d-flex align-items-center justify-content-center pt-5">
        <CountryApp />
      </Row>

    </Container>

  )
}

export default App
