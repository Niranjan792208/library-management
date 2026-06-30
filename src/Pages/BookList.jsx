import React, { useState } from 'react'

import  {Link } from 'react-router-dom'   

const BookList = () => {

  const [books, setBooks] = useState([])
    return (
    <div  className='max-w-5xl mx-auto p-6 space-y-6 bg-white shadow-sm border-gray-100'>
      <div className='flex flex-col sm:flex-row justify-between items-center border-b pb-4 gap-4  '>
        <h2 className='text-2xl font-bold text-gray-500 '>Manage Books</h2>
        

        <Link  to="/books/add" className='bg-blue-600 font-bold text-white p-3 rounded '>+ Add New Books</Link>
      </div>


      <div className='coverflow-x-auto border border-b border-gray-200 rounded-md'>
        <table className='w-full text-left  border-collapse'>
          <thead>
            <tr className='bg-gray-100 border border-b border-gray-200'>
              <th className='p-4 font-semibold text-gray-700'>Book Details</th>
              <th className='p-4 font-semibold text-gray-700' >ISBN & Category</th>
              <th className='p-4 font-semibold text-gray-700'>Stock Status</th>
              <th className='p-4 font-semibold text-gray-700'>Actions</th>
            </tr>
          </thead>
          <tbody>
           { books.length > 0 ? books.map((b)=>(
             <tr>
              <td>
                <div></div>
                <div></div>
              </td>

              <td>
                <div></div>
                <div></div>
              </td>

              <td>
                <div></div>
                <div>available of</div>
              </td>

              <td>
                <Link>Edit</Link>
                <button>Delete</button>
              </td>
            </tr>
           )) :(
            <tr  >
            <td colspan="4" className='p-8 text-center text-gray-400 font-semibold'>No books registered in the catalogue yet</td>
          </tr>
           )}
          </tbody>

          
        </table>
      </div>
    </div>
  )
}

export default BookList