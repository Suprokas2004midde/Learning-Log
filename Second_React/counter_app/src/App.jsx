import { useState } from 'react'
import './App.css'

function App() {
  let [count, setCount] = useState(0);

  function HandelDecrease(){
    setCount(count-1);
  }
  function HandelIncrease(){
    setCount(count+1);
  }
  function HandelReset(){
    setCount(0);
  }

  return (
    <div className="Total">
      <h1>Increment && Decrement</h1>
      <div className="utility">
        <button onClick={HandelDecrease}>-</button>
        <div className="value">{count}</div>
        <button onClick={HandelIncrease}>+</button>
      </div>
      <div className="reset_btn">
        <button onClick={HandelReset}>Reset</button>
      </div>
    </div>
  );
}

export default App
