import React from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

const Support = () => {

  /*
  //this is the part for consuming the query parameter passed value...

  const [searchParams]= useSearchParams();
  console.log(searchParams.get("text"));
  
  */

  const {value} = useParams(); //the name must be same as mentioned in the main router section ......


  const navigate = useNavigate();
  function clickHAndler(){
    //move to about page
    navigate("/about");
  }

  return (
    <div>
      <p>This is Support page</p>
      <br />
      <p> value is {value}</p>
      <button onClick={clickHAndler}>
        about page
      </button>
    </div>
  );
}

export default Support
