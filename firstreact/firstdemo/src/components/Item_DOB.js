import "./Item_DOB.css"

function Item_DOB(val){
    const day = val.day;
    const month = val.month;
    const year = val.year;

    return (
        <div className="Dob">
            <div>{day}</div>
            <div>{month}</div>
            <div>{year}</div>
        </div>
    )
}

export default Item_DOB;