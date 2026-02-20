import React from 'react'
import { useSelector } from 'react-redux'

const Home = () => {
    const user = useSelector((state) => state.user); // Access the user state from the Redux store

  return (
     <div className='p-6'>
      <h1 className="text-xl font-bold">Home Page</h1>
      <p className="mt-2">
        User: {user ? user.email : "No user logged in"}
      </p>
    </div>
  )
}

export default Home
