import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Spinner from "./Spinner";
import BlogDetails from "./BlogDetails";

const Blogs = () => {
  const { posts, loading } = useContext(AppContext);
  return (
    <div className="max-w-2xl mx-auto p-5 font-arial bg-white text-gray-800 mb-0">
      {loading ? (
        <div className="flex justify-center items-center min-h-[200px]">
          <Spinner />
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center text-gray-500 text-lg py-10">
          <p>No Post Found</p>
        </div>
      ) : (
        posts.map((post, id) => (
          <BlogDetails key={id} post={post} />
        ))
      )}
    </div>
  );
};

export default Blogs;
