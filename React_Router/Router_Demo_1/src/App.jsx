import { useState } from 'react'
import { Routes,Route,NavLink } from 'react-router-dom'
import './App.css'
import About from './components/About'
import Support from './components/Support'
import NotFound from './components/NotFound'
import Home from './components/Home'
import Labs from './components/Labs'
import MainHeader from './components/MainHeader'

function App() {

  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/support">Support</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/labs">Labs</NavLink>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<MainHeader/>}>
        // if we want the parent route element renders the child route element then we must use a tag/element Called "outlet" 
          <Route index element={<Home/>} /> // When MainHeader renders this index route renders ByDefault. 
          <Route path="/about" element={<About />} />
          <Route path="/support/:value" element={<Support />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App
