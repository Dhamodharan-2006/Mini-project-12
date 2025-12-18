import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Table, Button, Card, Row, Col } from 'react-bootstrap'
import { BookContext } from '../context/BookContext'
import { REMOVE_BOOK } from '../context/BookAction'

const BookList = () => {
  const { books, dispatch } = useContext(BookContext)

  const handleDelete = (id) => {
    dispatch({ type: REMOVE_BOOK, payload: id })
  }

  return (
    <>
      <div className="d-none d-md-block table-responsive">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>B no</th>
              <th>Title</th>
              <th>Author</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book, index) => (
              <tr key={book.id}>
                <td>{index + 1}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>
                  <Button variant="info" as={Link} to={`/view/${book.id}`} size="sm">
                    View
                  </Button>{' '}
                  <Button variant="warning" as={Link} to={`/edit/${book.id}`} size="sm">
                    Edit
                  </Button>{' '}
                  <Button variant="danger" onClick={() => handleDelete(book.id)} size="sm">
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      <div className="d-block d-md-none">
        <Row>
          {books.map((book, index) => (
            <Col xs={12} key={book.id} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>
                    {index + 1}. {book.title}
                  </Card.Title>
                  <Card.Text>
                    <strong>Author:</strong> {book.author}
                  </Card.Text>
                  <Button variant="info" as={Link} to={`/view/${book.id}`} className="me-2 mb-1" size="sm">
                    View
                  </Button>
                  <Button variant="warning" as={Link} to={`/edit/${book.id}`} className="me-2 mb-1" size="sm">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(book.id)} className="mb-1" size="sm">
                    Delete
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </>
  )
}

export default BookList

