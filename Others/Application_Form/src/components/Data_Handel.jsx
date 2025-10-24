import { useState } from "react";
import './Data_Handel.css';
import Form from "./Form.jsx";
import Done from "./Done_Page.jsx";


function App() {
  const [FormData, setFormData] = useState([]); //this syntax is used to store the data as and array of object...
  const [ShowForm, setshowform] = useState(true);

  function save_data(data) {
    setFormData(prevdata=>[...prevdata,data]);
    console.log([...FormData]);
    setshowform(false);
  }

  function NewentryHandel(){
    setshowform(true);
  }

  return (
    <div>
      <div>
        <h1>Personal Details Form</h1>
      </div>

      <div>
        {ShowForm?(<Form Onsavedata={save_data}/>):(<Done ShowData={FormData} OnEntry={NewentryHandel}/>)}
      </div>
    </div>
  );
}

export default App;
