import React,{useContext,useState,useEffect} from 'react'
import {useParams} from 'react-router-dom';
import {Form,Button, Container} from 'react-bootstrap';
import { BookContext } from '../context/BookContext';
import { ADD_BOOK, EDIT_BOOK } from '../context/BookAction';
import {useNavigate} from 'react-router-dom'

const BookForm=({isEdit})=>{
    const {books,dispatch}=useContext(BookContext)
    const[title,setTitle]=useState('')
    const[author,setAuthor]=useState('')
    const navigate=useNavigate();
    const {id}=useParams();

useEffect(()=>{
    if(isEdit){
        const bookToEdit=books.find(book=>book.id===parseInt(id))
        if(bookToEdit){
            setTitle(bookToEdit.title)
            setAuthor(bookToEdit.author)
        }
    }
},[id,isEdit,books])

const handleSubmit=(e)=>{
    e.preventDefault();
    if(isEdit){
        dispatch({
            type:EDIT_BOOK,
            payload:{id:parseInt(id),title,author}
        })
    }
    else{
        dispatch({
            type:ADD_BOOK,
            payload:{id:Date.now(),title,author}
        })
    }
    navigate('/')

}
return(
    <Container className='mb-3'>
    <Form onSubmit={handleSubmit}>
    <Form.Group className="mb-4 ">
  <Form.Label>Title</Form.Label>
  <Form.Control
    type="text"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="Enter book title"
    required
    className="w-100"
  />
</Form.Group>

<Form.Group className="mb-3">
  <Form.Label>Author</Form.Label>
  <Form.Control
    type="text"
    value={author}
    onChange={(e) => setAuthor(e.target.value)}
    placeholder="Enter author name"
    required
    className="w-100"
  />
</Form.Group>

<Button variant="primary" type="submit" className="w-100">
  {isEdit ? 'Update Book' : 'Add Book'}
</Button>

</Form>
</Container>

);
}
export default BookForm