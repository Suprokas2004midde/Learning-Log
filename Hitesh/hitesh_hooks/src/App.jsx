import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [counter,setcounter] = useState(0); // Default value
  // let counter= 10;

  const addValue = ()=>{
    //counter= counter + 1;
    setcounter(counter + 1);
    console.log("Added", counter);
  }
  const removeValue = () =>{
    //counter = counter-1;
    setcounter(counter-1);
    console.log("Removed ",counter);
  }
  return (
    <>
      <p>Counter : {counter}</p>
      <button onClick={addValue}> Add value: {counter}</button>
      <br />
      <br />
      <button onClick={removeValue}> Remove value: {counter}</button>
    </>
  );
}

export default App
