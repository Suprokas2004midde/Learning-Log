import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Pagination = () => {
    const{page,totalpages,handelpagechange} = useContext(AppContext);
  return (
    <div className='bg-indigo-600 flex justify-evenly sticky bottom-0'>
      <div className="flex flex-row gap-3 mb-[5px] mt-[5px]">
        {page > 1 && (
          <button
            onClick={() => handelpagechange(page - 1)}
            className="bg-gray-100 text-xl border rounded p-1.5 text-indigo-700 hover:bg-gray-800 hover:text-amber-50 "
          >
        
            Previous
          </button>
        )}

        {page < totalpages && (
          <button
            onClick={() => handelpagechange(page + 1)}
            className="bg-gray-100 text-xl border rounded p-1.5 text-indigo-700 hover:bg-gray-800 hover:text-amber-50"
          >
    
            Next
          </button>
        )}
      </div>
      <div className="flex flex-row justify-center content-center mt-[15px]">
        <p>
          Page <span>{page}</span> of <span>{totalpages}</span>
        </p>
      </div>
    </div>
  );
}

export default Pagination
