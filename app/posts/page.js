import Link from "next/link";
import { getPosts, getUsers } from "../../lib/axiosInterceptor";
import PostCardList from "./PostCards";

export const dynamic = "force-dynamic"; // runtime SSR

export default async function PostsPage() {
  const [posts, users] = await Promise.all([getPosts(), getUsers()]);

  // Map with id and user name
  const usersMap = Object.fromEntries(users.map((u) => [u.id, u.name]));
  

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Blog Posts</h1>
      {/* Post card list */}
      <PostCardList
        key="posts"
        initialPosts={posts.slice(0, 10)}
        usersMap={usersMap}
        allPosts={posts}
      />
    </main>
  );
}
