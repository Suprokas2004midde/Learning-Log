import { useState, useEffect, useCallback } from "react";
import "./App.css";
import { toast } from "react-toastify";

function App() {

  let [length, setlength] = useState(0);
  const [checkNumber, setcheckNumber] = useState(false);
  const [checkSpecialChar, setcheckspecialchar] = useState(false);
  const [Password, setpassword] = useState("");

  // Main method which generates random 
  let GeneratePassword = useCallback(()=>{
    let generatepass = " ";
    let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(checkNumber) char+= "0123456789"
    if(checkSpecialChar) char += "!@#$%^&*-_+=[]{}~`"; 

    for(let i=1;i<=length;i++){
      // Math.random() Always gives a floating point number between "0 =>" to "< 1" and multiplying with the length 
      // means the index will be in range. 
      //Math.floor() help us to get a number between 0 to "length - 1"... 

      let index = Math.floor(Math.random() * char.length);
      generatepass += char[index];
    }

    setpassword(generatepass);

  },[length,checkNumber,checkSpecialChar,setpassword])

  let HandleCopy = ()=>{
    if(length > 0){
      window.navigator.clipboard.writeText(Password);
      toast.success("Password Copied Successfully");
    }
    else toast.warning("Nothing to copy");
  }

  useEffect(()=>{
    GeneratePassword();
  },[length,checkNumber,checkSpecialChar])



  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-100">
      <h2 className="text-white text-center my-3">Password Generator</h2>
      <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-gray-600">
        <input
          type="text"
          value={Password}
          className="outline-none w-full py-1 px-3"
          placeholder="Password"
          readOnly
        />
        <button type="submit" onClick={() => HandleCopy()}>
          Copy
        </button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={0}
            max={50}
            onChange={(e) => {
              setlength(e.target.value);
            }}
          />
          <label>Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={checkNumber}
            onChange={() => {
              setcheckNumber((prev) => !prev);
            }}
          />
          <label>Number</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={checkSpecialChar}
            onChange={() => {
              setcheckspecialchar((prev) => !prev);
            }}
          />
          <label>Special Character</label>
        </div>
      </div>
    </div>
  );
}

export default App;
