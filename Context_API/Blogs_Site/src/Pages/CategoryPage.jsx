import React from "react";
import Header from "../components/Header";
import { useLocation, useNavigate } from "react-router";
import Blogs from "../components/Blogs";
import Pagination from "../components/Pagination";

const CategoryPage = () => {
  const navigation = useNavigate();
  const location = useLocation();
  const category = location.pathname.split("/").at(-1);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button
            onClick={() => navigation(-1)}
            className="mb-4 flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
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

          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 capitalize">
                {category}
              </h1>
              <p className="text-gray-600 mt-1">
                Browse all posts in the "{category}" category
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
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
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            Category: {category}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <Blogs />
          </div>

          <div className="flex justify-center">
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;

// import React from 'react'
// import Header from '../components/Header'
// import { useLocation, useNavigate} from 'react-router'
// import Blogs from '../components/Blogs';
// import Pagination from '../components/Pagination';

// const CategoryPage = () => {

//   const navigation = useNavigate();
//   const location = useLocation();
//   const catagory = location.pathname.split("/").at(-1);

//   return (
//     <div>
//       <Header />
//       <div>
//         <button onClick={()=>navigation(-1)}>Back</button>
//         <h2>Blogs On <span>{catagory}</span></h2>
//       </div>
//       <Blogs />
//       <Pagination />
//     </div>
//   )
// }

// export default CategoryPage
