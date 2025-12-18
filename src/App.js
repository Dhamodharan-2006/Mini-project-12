import React from 'react'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import { BookProvider } from './context/BookContext'
import NavigationBar  from './components/Navbar'
import Home from './pages/Home'
import AddBook from './pages/AddBook'
import EditBooks from './pages/EditBooks'
import ViewBook from './pages/ViewBook'
import { Container} from 'react-bootstrap'



function App() {
  return (
    <BookProvider>
      <Router>
        <NavigationBar/>
        <Container className='container mt-4'>
          
          <Routes>
            <Route exact path="/" element={<Home/>}/>
            <Route path='/add' element={<AddBook/>}/>
            <Route path='/edit/:id' element={<EditBooks/>}/>
            <Route path='/view/:id' element={<ViewBook/>}/>
          </Routes>
         
          </Container>
      </Router>
    </BookProvider>
  )
}

export default App