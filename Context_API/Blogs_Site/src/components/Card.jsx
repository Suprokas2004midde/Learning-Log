import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Card = () => {
    const {post,page,totalpages} = useContext(AppContext);
  return (
    <div>
        <p>{post.title}</p>
        <p>
             By <span>{post.author}</span> on <span>{post.category}</span>
        </p>
    </div>
  )
}

export default Card
