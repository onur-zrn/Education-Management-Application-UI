import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import AdminPage from './pages/Admin/AdminPage'
import Student from './pages/Student/Student'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Profile from './pages/Profile/Profile'
import ForgotPassword from './pages/Password/ForgotPassword'
import RefreshPassword from './pages/Password/RefreshPassword';


function RoutingPage() {
  return (
    <Router>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/student" element={<Student />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/refresh-password" element={<RefreshPassword />} />
            




        </Routes>
    </Router>
  )
}

export default RoutingPage