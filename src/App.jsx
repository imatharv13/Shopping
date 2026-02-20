import React from 'react'
import {auth} from './services/firebase'; // Import the auth instance from your firebase configuration
import AppRoutes from './routes/AppRoutes';


const App = () => {

  console.log("firebast : ",auth);
  return (
    <>
    <AppRoutes/>
    </>
  )
}

export default App
