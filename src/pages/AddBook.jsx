import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import BookForm from '../components/BookForm'

const AddBook = () => {
  return (
    <Container className="mt-3">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={8} lg={10}>
          <h2 className="mb-4 text-center">Add Book</h2>
          <BookForm isEdit={false} />
        </Col>
      </Row>
    </Container>
  )
}

export default AddBook

