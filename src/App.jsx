// src/App.js
import React from "react";

// Import necessary components from react-bootstrap
import { Container, Navbar, Nav, Card, Row, Col } from "react-bootstrap";

// Import bootstrap CSS in your app entry point (index.js ideally, but can also be here)
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      {/* React Fragment */}
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav"/>
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4">
          <h1>Welcome to React Bootstrap Cards</h1>

          {/* Cards */}
          <Row className="mt-3">
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180?text=Card+1" />
                <Card.Body>
                  <Card.Title>Card Title 1</Card.Title>
                  <Card.Text>
                    This is a sample text for card 1 to demonstrate react-bootstrap card component.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180?text=Card+2" />
                <Card.Body>
                  <Card.Title>Card Title 2</Card.Title>
                  <Card.Text>
                    This is a sample text for card 2. React Bootstrap makes UI responsive and modern.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180?text=Card+3" />
                <Card.Body>
                  <Card.Title>Card Title 3</Card.Title>
                  <Card.Text>
                    The third card also adapts nicely on various screen sizes using Bootstrap grid.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;