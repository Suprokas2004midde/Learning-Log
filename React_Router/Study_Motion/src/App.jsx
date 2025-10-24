import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import {Routes, Route} from 'react-router'
import Home from './pages//Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import './App.css'
import ProtectRoute from './components/ProtectRoute'

function App() {
  
  const[islogged,setislogged] = useState(false);

  // useEffect(()=>{
  //   console.log(islogged);
  // },[islogged])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Navbar islogged={islogged} setislogged={setislogged} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setislogged={setislogged} />} />
        <Route path="/signup" element={<Signup setislogged={setislogged} />} />
        <Route path="/dashboard" element={
          <ProtectRoute islogged={islogged}>
            <Dashboard /> 
          </ProtectRoute>}
        />
      </Routes>
    </div>
  );
}

export default App
