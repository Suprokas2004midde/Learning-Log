import { useState,useEffect } from "react";
import From from "./components/Form.jsx";

function App() {
  const [FormData, SetFormData] = useState([]);
  function OnSave(data) {
    SetFormData((prevData) => [...prevData,data]);
  }
  useEffect(()=>{console.log("Updated_Data: ", FormData)},[FormData]);
  return (
    <div>
      <div>
        <h1 className="text-center font-bold">Data Entry</h1>
      </div>
      <div>
        <From OnSave={OnSave} />
      </div>
    </div>
  );
}

export default App;
