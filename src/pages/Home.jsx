import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import BookList from '../components/BookList'

function Home() {
  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8}>
          <h1 className="mb-4 text-center">Book List</h1>
          <BookList />
        </Col>
      </Row>
    </Container>
  )
}

export default Home

