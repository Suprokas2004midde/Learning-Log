import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Pagination = () => {
  const { page, totalpages, handelpagechange } = useContext(AppContext);

  return (
    <div className="mt-0 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>Page</span>
        <span className="font-semibold text-blue-600">{page}</span>
        <span>of</span>
        <span className="font-semibold">{totalpages}</span>
      </div>

      <div className="flex items-center gap-2">
        {page > 1 && (
          <button
            onClick={() => handelpagechange(page - 1)}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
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
            Previous
          </button>
        )}

        <div className="flex items-center gap-1">
          {/* Show page numbers */}
          {Array.from({ length: Math.min(5, totalpages) }, (_, i) => {
            let pageNum;
            if (totalpages <= 5) {
              pageNum = i + 1;
            } else if (page <= 3) {
              pageNum = i + 1;
            } else if (page >= totalpages - 2) {
              pageNum = totalpages - 4 + i;
            } else {
              pageNum = page - 2 + i;
            }

            return (
              <button
                key={pageNum}
                onClick={() => handelpagechange(pageNum)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  page === pageNum
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {page < totalpages && (
          <button
            onClick={() => handelpagechange(page + 1)}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            Next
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default Pagination;


// import React, { useContext } from 'react'
// import { AppContext } from '../context/AppContext'

// const Pagination = () => {
//     const{page,totalpages,handelpagechange} = useContext(AppContext);
//   return (
//     <div className='bg-indigo-600 flex justify-evenly sticky bottom-0'>
//       <div className="flex flex-row gap-3 mb-[5px] mt-[5px]">
//         {page > 1 && (
//           <button
//             onClick={() => handelpagechange(page - 1)} //call  the function in the Appcontext file...
//             className="bg-gray-100 text-xl border rounded p-1.5 text-indigo-700 hover:bg-gray-800 hover:text-amber-50 "
//           >
        
//             Previous
//           </button>
//         )}

//         {page < totalpages && (
//           <button
//             onClick={() => handelpagechange(page + 1)}
//             className="bg-gray-100 text-xl border rounded p-1.5 text-indigo-700 hover:bg-gray-800 hover:text-amber-50"
//           >
    
//             Next
//           </button>
//         )}
//       </div>
//       <div className="flex flex-row justify-center content-center mt-[15px]">
//         <p>
//           Page <span>{page}</span> of <span>{totalpages}</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Pagination
