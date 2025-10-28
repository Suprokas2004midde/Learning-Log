import { createContext, useEffect, useState } from "react";
import { baseUrl } from "../baseurl";
import { useNavigate } from "react-router";



//Step-1
export const AppContext = createContext();

export function AppContextProvider({children}){
    const[loading,setloading] = useState(false);
    const[posts,setposts] = useState([]);
    const[page, setpage] = useState(1);
    const[totalpages, settotalpages] = useState(null);
    const navigation = useNavigate();

    async function fetchblogdata(page=1, tag=null, category){
        setloading(true);
        let url = `${baseUrl}?page=${page}`;
        if(tag){
            url += `&tag=${tag}`;
        }
        if(category){
            url += `&category=${category}`;
        }



        try{
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            setpage(data.page);
            setposts(data.posts);
            settotalpages(data.totalPages);
        }
        catch{
            console.log("Error fetching data");
            setpage(1);
            setposts([]);
            settotalpages(null);
        }
        setloading(false);
    }

    function handelpagechange(page){
        navigation({search: `?page=${page}`}) //This line just changes the search URL, it is not calling the API directly
        setpage(page); //The Call is HAppening in the App.jsx(UseEffect) file  
    }

    // fetchblogdata();

    const value = {
        loading,
        setloading,
        posts,
        setposts,
        page,
        setpage,
        totalpages,
        settotalpages,
        fetchblogdata,
        handelpagechange,
    }

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}