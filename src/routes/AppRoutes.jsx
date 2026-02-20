import React from 'react'
import { BrowserRouter , Route , Routes } from 'react-router-dom'
import Home from '../pages/Home'
import ProductDetails from '../pages/ProductDetails'
import ProtectedRoutes from './ProtectedRoutes'
import Cart from '../pages/cart'
import Checkout from '../pages/Checkout'
import Login from '../pages/Login'
import Register from '../pages/Register'    
import Products from '../pages/Products'
import Orders from '../pages/Orders'


const AppRoutes = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/products/:id' element={<ProductDetails/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>

        {/* Protected Routes */}

        <Route 
        path='/cart'
        element={
          <ProtectedRoutes>
            <Cart/>
        </ProtectedRoutes>
        }
        />
        <Route 
        path='/orders'
        element={
          <ProtectedRoutes>
            <Orders/>
        </ProtectedRoutes>
        }
        />
        <Route 
        path='/checkout'
        element={
          <ProtectedRoutes>
            <Checkout/>
        </ProtectedRoutes>
        }
        />
    </Routes>
    </BrowserRouter>

  )
}

export default AppRoutes
