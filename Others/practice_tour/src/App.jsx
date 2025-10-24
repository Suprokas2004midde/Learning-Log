import { useState } from 'react';
import Data from './Data';
import Tours from './components/Tours';
import './App.css';

function App() {
  const [tours,settours] = useState(Data);

  function removeHandler(id){
    // const newData = tours.filter((tour)=> { return tour.id !== id}); // must use return when we use curly braces  
    const newData = tours.filter( tour => tour.id !== id);
    settours(newData);
  }

  function HandelRefresh(){
    settours(Data);
  }
  
  if(tours.length == 0){
      return (
        <div className="refresh_page">
          <h2>No Tours Left</h2>
          <div>
            <button className="refresh_btn" onClick={HandelRefresh}>
              Refresh
            </button>
          </div>
        </div>
      );
  }

  return (
    <div>
      <Tours tours={tours} removeHandler={removeHandler}></Tours>
    </div>
  )
}

export default App
