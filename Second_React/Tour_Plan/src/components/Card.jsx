import { useState } from "react";
import './Card.css'
function Card({ id, cityName, price, image, description, removeTour }) {
  const [readmore, setreadmore] = useState(false);
  const info = readmore ? description : `${description.substring(0, 200)}...`;


  function readmoreHandler() {
    setreadmore(!readmore);
  }

  return (
    <div className="tour_card">
      <div className="tour_image_container">
        <img src={image} alt="" className="tour_image"/>
      </div>
      <div className="tour_content">
        <h2 className="tour_price">{price}</h2>
        <h2 className="tour_name ">{cityName}</h2>
      </div>
      <div className="tour_description">
        <p>
          {info}
          <span onClick={readmoreHandler} className="read_more">
            {readmore ? `show less` : `read more`}
          </span>
        </p>
      </div>
      <button className="interest_btn" onClick={() => removeTour(id)}>
        Not Interested
      </button>
    </div>
  );
}
export default Card;    