import Card from './Card';
import './Tours.css';

function Tours({tours,removeTour}){
    return (
        <div className='tours_container'>
            <h2 className='tours_title'>Tour With Midde</h2>
            <div className='cards_container'>
                {
                    tours.map((tour)=>{
                        return <Card key={tour.id}{...tour} removeTour={removeTour}></Card>;
                    })
                }
            </div>
        </div>

    )
}

export default Tours;