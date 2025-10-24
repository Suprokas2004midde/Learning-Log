import Card from './Card';
import './Tours.css';

function Tours({tours,removeHandler}){

    return (
        <div className='tour_page'>
            <h2 className='page_title'>Plan With Choise</h2>
            <div className='cards'>
                {
                    tours.map((tour)=>{
                        return(<Card {...tour} removeHandler={removeHandler}></Card>) 
                    })
                }
            </div>
        </div>
    )
}

export default Tours;