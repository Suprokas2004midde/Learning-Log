import { useState } from 'react'
import './App.css'
import Testimonials from './components/Testimonials'
import {reviews} from './Data'

function App() {

  return (
    <div className="flex flex-col justify-center items-center w-[100vw] h-[100vh] bg-amber-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Our Testimonials</h1>
        <div className="bg-violet-500 h-[4px] w-[1/2] mt-1"></div>
        <Testimonials reviews={reviews} />
      </div>
    </div>
  );
}

export default App
