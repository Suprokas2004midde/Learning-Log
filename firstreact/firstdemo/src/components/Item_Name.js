import "./Item_Name.css"
function Item_Name(value){
    const itemName= value.name;
    return (<p className="demo">{itemName}</p>)
}

export default Item_Name;