import React from 'react'

const Header = () => {
  return (
    <div className=" bg-blue-600">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-100 text-center mb-2">
        Welcome to Our Blog
      </h1>
      <p className="text-gray-300 text-center max-w-2xl mx-auto">
        Discover amazing articles, insights, and stories from our community of
        writers. Stay updated with the latest trends and topics that matter to
        you.
      </p>
    </div>
  );
}

export default Header
