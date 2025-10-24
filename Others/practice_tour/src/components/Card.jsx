
import { useState } from 'react';
import './Card.css';

function Card({id,cityName,price,description,image,removeHandler}){
    const [readmore,setreadmore] = useState(false);
    let info = readmore ? `${description}` :  `${description.substring(0,200)}....`;

    function readmoreHandler(){
        setreadmore(!readmore);
    }

    return(
        <div className='card'>
            <div className='tour_img'>
                <img src={image} alt={cityName} className='tour_image'/>
            </div>
            <div className='tour_details'>
                <h4 className='tour_price'>{price}</h4>
                <h4 className='tour_city'>{cityName}</h4>
            </div>
            <div className='description'>
                {info}
                <span className='read_more' onClick={readmoreHandler}>
                    {readmore ? `show less`: `readmore`}
                </span>
            </div>
            <button className='remove_btn' onClick={()=>removeHandler(id)}>Not Interessted</button>
        </div>
    )
}

export default Card;