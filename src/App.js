import React from "react";
import { Navbar, Container, Nav, Card, Button, Form } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">

        {/* Top navigation bar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Link</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Main page heading */}
        <h1 style={{ textAlign: "center", margin: "20px" }}>
          Welcome to My First React App 🚀
        </h1>

        {/* Three example cards */}
        <Container style={{ display: "flex", gap: "20px", justifyContent: "center" }}>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Basic Plan</Card.Title>
              <Card.Text>Perfect for beginners.</Card.Text>
              <Button variant="primary">Start</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Pro Plan</Card.Title>
              <Card.Text>For intermediate users.</Card.Text>
              <Button variant="success">Upgrade</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Premium Plan</Card.Title>
              <Card.Text>Best for professionals.</Card.Text>
              <Button variant="warning">Go Premium</Button>
            </Card.Body>
          </Card>

        </Container>

        {/* Simple contact form */}
        <Container style={{ maxWidth: "700px", marginTop: "40px", marginBottom: "40px" }}>
          <Card>
            <Card.Body>
              <Card.Title className="mb-3">Contact Form</Card.Title>
              <Form>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="Write your message" />
                </Form.Group>

                <Button variant="primary" type="submit">
                  Submit
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Container>

      </div>
    </>
  );
}

export default App;