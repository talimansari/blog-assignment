import { getPosts, getUsers } from "../../lib/axiosInterceptor";

export const dynamic = "force-dynamic"; // runtime fetch

export default async function PostsPage() {
  const [posts, users] = await Promise.all([getPosts(), getUsers()]);
  
  // Map with id and user name
  const usersMap = {};
  users.forEach((user) => {
    usersMap[user.id] = user.name;
  });
  console.log(usersMap)

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Blog Posts</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 12).map((post) => (
          <article
            key={post.id}
            className="p-5 border rounded-2xl shadow-sm bg-white hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold mb-2 line-clamp-2">
              {post.title}
            </h2>
            <p className="text-gray-600 mb-3 line-clamp-3">
              {post.body}
            </p>
            <p className="text-sm text-gray-500">
              Author: <span className="font-medium">{usersMap[post.userId]}</span>
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
