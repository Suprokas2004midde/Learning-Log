// import { useState } from 'react';
import './Done_Page.css';


function Done_Page(props){
    return (
      <div className="done-container">
        <h2>Submitted Successfully</h2>
        {props.ShowData && props.ShowData.length > 0 ? (
          props.ShowData.map((entry,index) => (
            <div key={index} className="data-entry">
              <p>
                <strong>Name: </strong>
                {entry.name}
              </p>
              <p>
                <strong>Email Id: </strong>
                {entry.email}
              </p>
              <p>
                <strong>Contact No: </strong>
                {entry.contact}
              </p>
              <p>
                <strong>Address: </strong>
                {entry.address}
              </p>
              <p>
                <strong>Pin Code: </strong>
                {entry.pin}
              </p>
            </div>
          ))
        ) : (
          <p>No data Has been Submitted yet.</p>
        )}
        <button onClick={props.OnEntry}>New Entry</button>
      </div>
    );
}

export default Done_Page;