import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards";
import { filterData, apiUrl } from "./Data";
import Spinner from "./components/Spinner";
import { toast } from "react-toastify";

function App() {
  const [loading, setloading] = useState(true);
  const [courses, setcouurses] = useState([]);
  const [category, setcategory] = useState(filterData[0].title);

  const fetchdata = async () => {
    setloading(true);
    try {
      const response = await fetch(apiUrl);
      const output = await response.json();
      setcouurses(output.data);
      console.log(output);
    } catch {
      toast.error("Network Error!");
    }
    setloading(false);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-700 ">
      <div>
        <Navbar />
      </div>
      <div>
        <Filter
          filterData={filterData}
          category={category}
          setcategory={setcategory}
          className="gap-5"
        />
      </div>
      <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
        {loading ? (
          <Spinner />
        ) : (
          <Cards courses={courses} category={category} />
        )}
      </div>
    </div>
  );
}

export default App;
