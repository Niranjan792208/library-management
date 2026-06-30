import React from 'react'
import {Link} from 'react-router-dom'

const BookForm = () => {
  return (
    <div className='max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-lg border border-gray-300 shadow-sm'>
     <div className='flex items-center justify-between border border-b pb-4'>
        <h1 className='text-2xl font-bold text-gray-700'>Add New Book</h1>
        <Link className='text-blue-500  hover:underline   '>Back To List</Link>
     </div> 

     <form action=" ">
      <div className='grid grid-cols-3 md:grid-cols-2 gap-5'>
         
          
        <div className='md:col-span-2 ' >
          <label htmlFor="" className='block text-gray-700 font-semibold mb-1'> Book Title </label>
          <input type="text" name="" id="" className='w-full border border-gray-300 p-2.5 rounded'/>
        </div>


       <div>
        <label htmlFor=""  className='block text-gray-700 font-semibold mb-1'> Author </label>
          <input type="text" name="" id="" className='w-full border border-gray-300 p-2.5 rounded'/>
       </div>

       <div>
        <label htmlFor="" className='block text-gray-700 font-semibold mb-1'> ISBN </label>
          <input type="text" name="" id="" className='w-full border border-gray-300 p-2.5 rounded'/>
       </div>

       <div>
        <label htmlFor="" className='block text-gray-700 font-semibold mb-1'> Genre/Category </label>
          <input type="text" name="" id="" className='w-full border border-gray-300 p-2.5 rounded'/>
       </div>
 
         <div>
        <label htmlFor="" className='block text-gray-700 font-semibold mb-1'>Published Year </label>
          <input type="text" name="" id="" className='w-full border border-gray-300 p-2.5 rounded'/>
       </div>

        <div className=' md:col-span-2'>
        <label htmlFor="" className='block text-gray-700 font-semibold mb-1'>Total Copies </label>
          <input type="text" name="" id="" className='w-full border border-gray-300 p-2.5 rounded'/>

               <div  className='pt-4 flex justify-end gap-3  '>
        <Link className=' bg-gray-100 font-semibold hover:bg-gray-300 text-gray-500 px-5 py-2.5 rounded border border-gray-300 '>Cancel</Link>
        <button className=' bg-blue-500 hover:bg-blue-800 text-white px-5 py-2.5  rounnded-xl '> Add Books</button>
       </div> 
       
       </div>

  
      </div>
    </form>
    </div>
  )
}

export default BookForm