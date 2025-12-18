import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import BookDetails from '../components/BookDetails'

function ViewBook() {
  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={8} lg={10}>
          <h2 className="mb-4 text-center">View Book</h2>
          <BookDetails />
        </Col>
      </Row>
    </Container>
  )
}

export default ViewBook
