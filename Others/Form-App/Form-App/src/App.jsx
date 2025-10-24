import './App.css'
import From from "./Component/Form.jsx";
import {Routes, Route, Link} from "react-router-dom";

function App() {

    return (
      <div className="min-h-screen min-w-screen bg-gradient-to-b from-cyan-900 via-cyan-950 to-black flex items-center justify-center px-4 py-8">
        <From />
      </div>
    );
}

export default App
