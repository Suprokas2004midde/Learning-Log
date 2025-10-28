import React, { useEffect, useState } from 'react'
import { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router';
import Header from '../components/Header';
import Spinner from '../components/Spinner';
import BlogDetails from '../components/BlogDetails';
import { AppContext } from '../context/AppContext';


const BlogPage = () => {
  const blogBaseUrl = "https://codehelp-apis.vercel.app/api/"; 
  const[Blogs,setBlogs] = useState(null);
  const [relatedblogs, setrelatedBlogs] = useState([]); 
  const location = useLocation();
  const navigation = useNavigate();
  const {loading, setloading} =  useContext(AppContext);
  const blogId = location.pathname.split("/").at(-1);

  async function  fetchRelatedBlogs(){
    setloading(true);
    let url = `${blogBaseUrl}get-blog?blogId=${blogId}`;
    console.log(url);
    try{
      const response = await fetch(url);
      const data = await response.json();

      setBlogs(data.blog);
      setrelatedBlogs(data.relatedBlogs);
      console.log(relatedblogs)
    }
    catch{
      console.log("Error in BlogId Call")
      setBlogs(null);
      setrelatedBlogs([]);
    }
    setloading(false);
  }
  useEffect(()=>{
    if(blogId){
      fetchRelatedBlogs();
    }
  },[location.pathname])
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => navigation(-1)}
          className="mb-6 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>
      </div>
      <div className="max-w-2xl mx-auto p-5 font-arial bg-white text-gray-800">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            {" "}
            <Spinner />{" "}
          </div>
        ) : Blogs ? (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <BlogDetails post={Blogs} />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {" "}
                Related Blogs
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {relatedblogs.map((post) => {
                  return (
                    <div
                      key={post.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <BlogDetails post={post} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xl font-medium text-gray-800 mb-2">No Blog found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogPage
