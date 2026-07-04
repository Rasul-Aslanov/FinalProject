import React, { useContext } from 'react'
import { Route, BrowserRouter, Routes, Navigate } from 'react-router-dom'
import Designs from "./designs"
import Home from './home'
import Login from './login'
import Signup from './signup'
import Dashboard from './dashboard'
import Docs from "./docs"
import Structures from "./structures"
import Account from "./account"
import Admin from "./admin"
import Basket from "./basket"
import Favorites from "./favorites"
import MainLayout from "./layouts/mainlayouts";
import { AppProvider, AppContext } from './context/AppContext'

function HomeRoute() {
  const { user } = useContext(AppContext);
  return user ? <Dashboard /> : <Home />;
}

function ProtectedRoute({ children }) {
  const { user } = useContext(AppContext);
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path='/' element={<HomeRoute />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/docs' element={<Docs />} />
            <Route path='/structures' element={<Structures />} />
            <Route 
              path="/account" 
              element={
                <ProtectedRoute>
                  <Account />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/design" 
              element={
                <ProtectedRoute>
                  <Designs />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/basket" 
              element={
                <ProtectedRoute>
                  <Basket />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/favorites" 
              element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>
              } 
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App