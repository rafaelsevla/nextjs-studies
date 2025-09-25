"use client";

interface PostProps {
  id: number;
  title: string;
  body: string;
  userId: number;
}

import { useEffect, useState } from "react";

export default function PagePostsByClient() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.posts));
  }, []);

  return (
    <div>
      <h1 className="text-center mt-5 mb-2 font-bold text-3xl">Todos os posts</h1>

      <div className="flex flex-col gap-4 mx-2">
        {posts.map((post: PostProps) => (
          <div key={post.id} className="bg-gray-200 p-4 rounded-md">
            <h2 className="font-bold">{post.title}</h2>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
