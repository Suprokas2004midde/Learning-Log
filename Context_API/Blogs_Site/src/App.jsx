import { useContext, useEffect, useState } from 'react'
import './App.css'
import { AppContext } from './context/AppContext'
import {Routes,Route, useSearchParams, useLocation} from 'react-router'
import Home from './Pages/Home'
import CategoryPage from './Pages/CategoryPage'
import BlogPage from './Pages/BlogPage'
import TagPage from './Pages/TagPage'



function App() {
  
  const{fetchblogdata} = useContext(AppContext);
  const [searchparam, setsearchparam] = useSearchParams();
  const location = useLocation();

  useEffect(()=>{
    const page = searchparam.get("page") ?? 1;

    if(location.pathname.includes("tags")){
      const tag = location.pathname.split("/").at(-1).replaceAll("-"," ");
      fetchblogdata(page,tag);
    }
    else if(location.pathname.includes("categories")){
      const category = location.pathname.split("/").at(-1).replaceAll("-"," ");
      fetchblogdata(page, null, category)
    }
    else{
      fetchblogdata(page);
    }

  },[location.pathname, location.search]) //location.ssearch parameter is responsible for calling the api again when page changes.... 

  return (
   <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/blog/:blogId' element={<BlogPage />}/>
      <Route path='/tags/:tag' element={<TagPage />}/>
      <Route path='/categories/:category' element={<CategoryPage />}/>
      
   </Routes>
  )
}

export default App
