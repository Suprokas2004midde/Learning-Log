import { createContext, useEffect, useState } from "react";
import { baseUrl } from "../baseurl";



//Step-1
export const AppContext = createContext();

export function AppContextProvider({children}){
    const[loading,setloading] = useState(false);
    const[posts,setposts] = useState([]);
    const[page, setpage] = useState(1);
    const[totalpages, settotalpages] = useState(null);

    async function fetchblogdata(page=1){
        setloading(true);
        const url = `${baseUrl}?page=${page}`;
        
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
        setpage(page);
        fetchblogdata(page);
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