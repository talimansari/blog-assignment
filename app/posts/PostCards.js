"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { getPosts } from "@/lib/axiosInterceptor";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

export default function PostCardList({ usersMap, allPosts }) {
  const { items: posts, hasMore, loaderRef } = useInfiniteScroll(allPosts, 10);

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between"
          >
            <Link href={`/posts/${post.id}`}>
              <div>
                <h2 className="text-2xl font-bold mb-3 line-clamp-2 text-gray-900 hover:text-blue-600 transition-colors duration-200">
                  {post.title}
                </h2>

                <p className="text-gray-700 mb-4 line-clamp-4">{post.body}</p>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-semibold">
                  {usersMap[post.userId]?.[0] || "U"}
                </div>
                <p className="text-sm text-gray-500">
                  Author:{" "}
                  <span className="font-medium">{usersMap[post.userId]}</span>
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {hasMore ? (
        <div
          ref={loaderRef}
          className="h-12 flex justify-center items-center text-gray-500 mt-6"
        >
          Loading more...
        </div>
      ) : (
        <p className="text-center py-4 text-gray-400 font-medium mt-6">
          All posts loaded.
        </p>
      )}
    </>
  );
}
