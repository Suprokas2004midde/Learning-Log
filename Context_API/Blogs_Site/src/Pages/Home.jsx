import React from 'react'
import Header from '../components/Header'
import Pagination from '../components/Pagination'
import Blogs from '../components/Blogs' 


const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="space-y-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <Blogs />
        </div>
        <div className="flex justify-center">
          <Pagination />
        </div>
      </div>
    </div>
  );
}

export default Home;
