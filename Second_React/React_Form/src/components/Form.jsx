import { useState } from "react";

function Form({ OnSave }) {

  const [newData, setnewData] = useState({
    first_Name: "",
    last_Name: "",
    Email: "",
    Address: "",
    Country: "",
    City: "",
    State: "",
    Zip_Code: "",
    comments: false,
    candidates: false,
    offers: false,
    notification: "",
  });

  // console.log(newData);
  function HandelChange(event) {
    const { type, name, value, checked } = event.target;
    setnewData((prev) => {
      return {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  }

  function HandelForm(event){
    event.preventDefault();
    OnSave(newData);
    setnewData({
      first_Name: "",
      last_Name: "",
      Email: "",
      Address: "",
      Country: "",
      City: "",
      State: "",
      Zip_Code: "",
      comments: false,
      candidates: false,
      offers: false,
      notification: "",
    });

  }

  return (
    <div>
      <form onSubmit={HandelForm}>
        <label htmlFor="">First Name:</label>
        <br></br>
        <input
          type="text"
          name="first_Name"
          value={newData.first_Name}
          onChange={HandelChange}
          placeholder="First Name"
        />

        <br />

        <label htmlFor="">Last Name:</label>
        <br></br>
        <input
          type="text"
          name="last_Name"
          value={newData.last_Name}
          onChange={HandelChange}
          placeholder="Last Name"
        />

        <br />

        <label htmlFor="">Address:</label>
        <br></br>
        <input
          type="text"
          name="Address"
          value={newData.Address}
          onChange={HandelChange}
          placeholder="Address"
        />

        <br />

        <label htmlFor="">Email:</label>
        <br></br>
        <input
          type="email"
          name="Email"
          value={newData.Email}
          onChange={HandelChange}
          placeholder="Abc@gmail.com"
        />

        <br />

        <label htmlFor="Country">Countery:</label>
        <br></br>
        <select
          id="Country"
          name="Country"
          value={newData.Country}
          onChange={HandelChange}
        >
          <option value="India">India</option>
          <option value="America">America</option>
          <option value="China">China</option>
          <option value="Japan">Japan</option>
          <option value="France">France</option>
        </select>

        <br />

        <label htmlFor="">City:</label>
        <br></br>
        <input
          type="text"
          name="City"
          value={newData.City}
          onChange={HandelChange}
          placeholder="City"
        />

        <br />

        <label htmlFor="">State:</label>
        <br></br>
        <input
          type="text"
          name="State"
          value={newData.State}
          onChange={HandelChange}
          placeholder="West Bengal"
        />

        <br />

        <label htmlFor="">Zip Code:</label>
        <br></br>
        <input
          type="text"
          name="Zip_Code"
          value={newData.Zip_Code}
          onChange={HandelChange}
          placeholder="700001"
        />

        <br />

        <label htmlFor="">By_Email:</label>
        <br />

        <input
          id="comments"
          type="checkbox"
          name="comments"
          checked={newData.comments}
          onChange={HandelChange}
        />
        <label htmlFor="comments"> Comments</label>
        <br />

        <label htmlFor="comments">
          Get Notified When Someone posts a comment on a posting
        </label>

        <br />

        <input
          id="candidates"
          type="checkbox"
          name="candidates"
          checked={newData.candidates}
          onChange={HandelChange}
        />
        <label htmlFor="candidates"> Candidates</label>
        <br />

        <label htmlFor="candidates">
          Get Notified When Someone applies for a job
        </label>

        <br />

        <input
          id="offers"
          type="checkbox"
          name="offers"
          checked={newData.offers}
          onChange={HandelChange}
        />
        <label htmlFor="offers"> Offers</label>
        <br />

        <label htmlFor="offers">
          Get Notified When Someone accept or reject an offer
        </label>

        <label htmlFor="">Push Notification: </label>
        <br />
        <input
          type="radio"
          onChange={HandelChange}
          name="notification"
          id="Everything"
          value="Everything"
          checked={newData.notification === "Everything"}
        />
        <label htmlFor="Everything">Everything</label>
        <br />
        <input
          type="radio"
          onChange={HandelChange}
          name="notification"
          id="Same_As_Email"
          value="Same_As_Email"
          checked={newData.notification === "Same_As_Email"}
        />
        <label htmlFor="Same_As_Email">Same_As_Email</label>
        <br />
        <input
          type="radio"
          onChange={HandelChange}
          name="notification"
          id="No_Notification"
          value="No_Notification"
          checked={newData.notification === "No_Notification"}
        />
        <label htmlFor="No_Notification">No_Notification</label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
export default Form;
