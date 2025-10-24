import { useState } from 'react'
import Data from './Data' 
import Tours from './components/Tours'

import './App.css'
import data from './Data';

function App() {
  const[tours, SetTours] = useState(Data);

  function RemoveCard(id){
      const newData = tours.filter( (tour) => tour.id !== id )
      SetTours(newData);
  }

  if(tours.length === 0){
    return (
      <div className='refresh_page'>
        <h2>No tour Left</h2>
        <button className='refresh_btn' onClick={()=>SetTours(data)}>Refresh</button>
      </div>
    )
  }

  return (
    <div>
      <Tours tours = {tours} removeTour={RemoveCard}></Tours>
    </div>
  )
}

export default App
