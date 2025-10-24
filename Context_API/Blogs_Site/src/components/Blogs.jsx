import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Spinner from "./Spinner";
import Card from "./Card";

const Blogs = () => {
  const { posts, loading } = useContext(AppContext);
  return (
    <div className="max-w-2xl mx-auto p-5 font-arial bg-white text-gray-800">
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
          <div
            key={id}
            className="mb-8 pb-5 border-b border-gray-200 last:border-b-0"
          >
            <p className="text-xl text-blue-600 hover:text-blue-700 hover:underline cursor-pointer font-bold leading-tight mb-1 visited:text-purple-600">
              {post.title}
            </p>
            <p className="text-sm text-green-700 leading-relaxed mb-1">
              By{" "}
              <span className="text-blue-600 hover:underline cursor-pointer">
                {post.author}
              </span>{" "}
              on{" "}
              <span className="text-blue-600 hover:underline cursor-pointer">
                {post.category}
              </span>
            </p>
            <p className="text-sm text-gray-500 mb-1">
              Posted On <span>{post.date}</span>
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mt-1 max-w-full">
              {post.content}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag, index) => {
                return (
                  <span
                    key={index}
                    className="inline-block px-3 py-1 text-sm text-blue-600 bg-gray-50 border border-gray-200 rounded-full hover:bg-blue-50 hover:border-blue-600 cursor-pointer transition-all duration-150 ease-in-out"
                  >{`#${tag} `}</span>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Blogs;
