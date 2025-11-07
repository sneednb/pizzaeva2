import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Contact from './pages/Contact.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Users from './pages/Users.jsx'
import Products from './pages/Products.jsx'
import NotFound from './pages/NotFound.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'

function PrivateRoute({ children }){
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />
}

export default function App(){
  return (
    <AuthProvider>
      <Navbar/>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />

          <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
          <Route path="/gestion/usuarios" element={<PrivateRoute><Users/></PrivateRoute>} />
          <Route path="/gestion/productos" element={<PrivateRoute><Products/></PrivateRoute>} />

          <Route path="*" element={<NotFound/>} />
        </Routes>
      </div>
      <Footer/>
    </AuthProvider>
  )
}
