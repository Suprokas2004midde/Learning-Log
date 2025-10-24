import { useContext, useEffect, useState } from 'react'
import Blogs from './components/Blogs'
import Pagination from './components/Pagination'
import Header from './components/Header'
import './App.css'
import { AppContext } from './context/AppContext'




function App() {
  
  const{fetchblogdata} = useContext(AppContext);

  useEffect(()=>{
    fetchblogdata();
  },[])

  return (
    <div>
      <Header/>
      <Blogs/>
      <Pagination/>
    </div>
  )
}

export default App
