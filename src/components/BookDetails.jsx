import React, { useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card, Button, Container, Row, Col } from 'react-bootstrap'
import { BookContext } from '../context/BookContext'

const BookDetails = () => {
  const { books } = useContext(BookContext)
  const { id } = useParams()
  const book = books.find((book) => book.id === parseInt(id))

  if (!book) {
    return <div className="text-center mt-4">Book Not Found</div>
  }

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={8} lg={6}>
          <Card>
            <Card.Body>
              <Card.Title className="mb-3">{book.title}</Card.Title>
              <Card.Text>
                <strong>Author:</strong> {book.author}
              </Card.Text>
              <Button variant="primary" as={Link} to="/" className="mt-3 w-100">
                Back to Home
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default BookDetails
