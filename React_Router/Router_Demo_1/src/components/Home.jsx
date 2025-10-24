import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';

const Home = () => {

  const[value,setvalue] = useState('');

  const navigate = useNavigate();
  function clickHAndler(){
    
    // This is for query parameter where we don't have to mention the variable part in the router section...
    // navigate(`/support?text=${value}`);

    //This is the path parameter format...
    navigate(`/support/${value}`);
  }

  function changeHandler(event){
    setvalue(event.target.value);
    // console.log(value);
  }


  return (
    <div>
      <p>This is Home page</p>
      <input type="text" onChange={changeHandler}/>
      <button onClick={clickHAndler}>
        Support page
      </button>
    </div>
  )
}

export default Home;
