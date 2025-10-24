import { useState } from 'react'
import './App.css'
import Spline from "@splinetool/react-spline";


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Spline scene="https://prod.spline.design/SHwBUrmAViEHO8tb/scene.splinecode" />
    </div>
  );
}

export default App
