import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'
import BookForm from '../components/BookForm'

function EditBooks() {
  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={8} lg={10}>
          <h2 className="mb-4 text-center">Edit Book</h2>
          <Card className="p-3 shadow-sm">
            <BookForm isEdit={true} />
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default EditBooks

