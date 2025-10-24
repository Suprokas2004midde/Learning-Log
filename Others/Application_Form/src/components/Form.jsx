import { useState } from 'react';
import './Form.css';

function Main_Form(props){
    let [Name,setName] = useState('');
    let [Email,setEmail] = useState('');
    let [Contact,setContact] = useState('');
    let [Address,setAddress] = useState('');
    let [Pin,setPin]= useState('');

    function HandelName(event){
        setName(event.target.value);
        // console.log(Name)
    }
    function HandelEmail(event){
        setEmail(event.target.value);
    }
    function HandelContact(event){
        setContact(event.target.value);
    }
    function HandelPin(event) {
       setPin(event.target.value);
    }
    function HandelAddress(event) {
      setAddress(event.target.value);
    }

    function HandelForm(event){
        event.preventDefault();

        const Submit_Data = {
            name: Name,
            email: Email,
            contact: Contact,
            address: Address,
            pin: Pin
        };

        setName('');
        setContact('');
        setEmail('');
        setAddress('');
        setPin('');

        console.log(Submit_Data);

        //Passing it to the main function
        props.Onsavedata(Submit_Data);
    }

    return (
      <form onSubmit={HandelForm} className="form-container">
        <div>
          <div className="input-group">
            <label htmlFor="name ">Name:</label>
            <input
              type="text"
              placeholder="Enter your Name"
              value={Name}
              required
              onChange={HandelName}
            />
          </div>
          <div className="input-group">
            <label htmlFor="email id">Email Id: </label>
            <input
              type="email"
              id=""
              placeholder="Email Id"
              value={Email}
              required
              onChange={HandelEmail}
            />
          </div>
          <div className="input-group">
            <label htmlFor="name">Address: </label>
            <input
              type="text"
              placeholder="Place Address Here"
              required
              value={Address}
              onChange={HandelAddress}
            />
          </div>
          <div className="input-group">
            <label htmlFor="Contact">Contact No: </label>
            <input
              type="number"
              placeholder="Contact No."
              value={Contact}
              required
              onChange={HandelContact}
            />
          </div>
          <div className="input-group">
            <label htmlFor="Pin No.">Pin No: </label>
            <input
              type="number"
              value={Pin}
              placeholder="Pin Code"
              onChange={HandelPin}
            />
          </div>
        </div>
        <div className="button-container">
          <button type="submit"> Submit </button>
        </div>
      </form>
    );
}

export default Main_Form;