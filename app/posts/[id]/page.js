import { getCommentsByPostId, getPostById, getUserById } from "../../../lib/axiosInterceptor";

export const dynamic = "force-dynamic";

export default async function PostDetail({ params }) {
  const { id } = params;

  const post = await getPostById(id);
  const user = await getUserById(post.userId);
  const comments = await getCommentsByPostId(id);

  return (
    <main className="p-6 max-w-3xl mx-auto space-y-8">
      {/* Post Section */}
      <article className="bg-white p-6 rounded-2xl shadow">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-600 mb-6">{post.body}</p>

        <div className="border-t pt-4 mt-4 text-sm text-gray-500">
          <p>
            Author:{" "}
            <span className="font-medium text-gray-800">{user.name}</span>
          </p>
          <p>Email: {user.email}</p>
          <p>Company: {user.company?.name}</p>
        </div>
      </article>

      {/* Comments Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Comments ({comments.length})</h2>
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 bg-gray-50 border rounded-xl shadow-sm"
            >
              <p className="font-medium text-gray-800">{comment.name}</p>
              <p className="text-sm text-gray-500 mb-2">{comment.email}</p>
              <p className="text-gray-700">{comment.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
