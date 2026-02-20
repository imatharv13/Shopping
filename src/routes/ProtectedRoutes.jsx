import React from 'react'
import { Navigate } from 'react-router-dom'
import { auth } from '../services/firebase';

const ProtectedRoutes = ({children}) => {  // children is the component that we want to protect

    const user  =  auth.currentUser; // Get the current user from Firebase Authentication

    if(!user){ // If there is no user, redirect to login page
        return <Navigate to='/login'/>
    }
  return children; // If there is a user, render the children components (protected routes)
}

export default ProtectedRoutes
