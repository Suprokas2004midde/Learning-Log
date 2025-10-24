import logo from "./logo.svg";
import "./App.css";
import Items from "./components/Item_Name"; //Name in the red part is not depend on the actual component name rather yyou can define it any on your own and use it in the app.js file. 
import Item_DOB from "./components/Item_DOB";
// If I am exporting a component in default mode the i can use any name while importing.
// And, If i use named function export then i have to used that name while importing. Otherwise, error occured.


function App() {
  const itemNameTwo = "karan";
  return (
    <div className="App">
      <header>
        <Items name="Suprokas"></Items>
        <Item_DOB day="19" month="December" year="2004"></Item_DOB>
        <div className="first">Hello World</div>
        <Items name={itemNameTwo}></Items>
        <Item_DOB day="22" month="November" year="2000"></Item_DOB>

        <Items name="Sam"></Items>
        <Item_DOB day="31" month="January" year="1999"></Item_DOB>
      </header>
    </div>
  );
}

export default App;
