import React from 'react'
import { NavLink } from 'react-router';

const BlogDetails = ({post,id}) => {
  return (
    <div>
      <div
        key={id}
        className="mb-8 pb-5 border-b border-gray-200 last:border-b-0"
      >
        <NavLink to={`/blog/${post.id}`}>
          <p className="text-xl text-blue-600 hover:text-blue-700 hover:underline cursor-pointer font-bold leading-tight mb-1 visited:text-purple-600">
            {post.title}
          </p>
        </NavLink>
        <p className="text-sm text-green-700 leading-relaxed mb-1">
          By{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">
            {post.author}
          </span>{" "}
          on{" "}
          <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>
            <span className="text-blue-600 hover:underline cursor-pointer">
              {post.category}
            </span>
          </NavLink>
        </p>
        <p className="text-sm text-gray-500 mb-1">
          Posted On <span>{post.date}</span>
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mt-1 max-w-full">
          {post.content}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag, index) => (
            <NavLink key={index} to={`/tags/${tag.replaceAll(" ","-")}`}>
              <span
                className="inline-block px-3 py-1 text-sm text-blue-600 bg-gray-50 border border-gray-200 rounded-full hover:bg-blue-50 hover:border-blue-600 cursor-pointer transition-all duration-150 ease-in-out"
              >{`#${tag} `}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogDetails
