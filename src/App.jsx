import React from 'react'
import { Route, Routes } from 'react-router-dom'  
import Login from './Pages/Login'
import Layouts from './Components/Layouts'
import BookList from './Pages/BookList'
import MemberList from './Pages/MemberList'
import BookForm from './Pages/BookForm'



const App = () => {
  return (
    <Routes>
       <Route path='/login' element={<Login />}/> 
      <Route path='/' element={<Layouts/>}>
        
          <Route path='books' index element={<BookList />}/>
          <Route path='books/add' element={<BookForm />}></Route>
           <Route path='members' element={<MemberList />}/>
      </Route>
      
    </Routes>
  )
} 

export default App