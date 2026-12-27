import { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=6",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        setPosts(data);
      } catch {
        setError("Unable to load posts. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [retry]);

  return (
    <div className="min-h-screen bg-gray-950 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-3">
          Public Posts
        </h1>

        <p className="text-gray-400 text-center mb-10">
          Explore posts fetched from a public API.
        </p>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-gray-900 p-6 rounded-xl animate-pulse"
              >
                <div className="h-5 bg-gray-700 rounded w-1/3 mb-5"></div>
                <div className="h-4 bg-gray-700 rounded w-full mb-3"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6 mb-3"></div>
                <div className="h-4 bg-gray-700 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Displaying Error Message */}
        {!loading && error && (
          <div className="text-center">
            <p className="text-red-400 mb-4">{error}</p>

            <button
              onClick={() => setRetry(retry + 1)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        )}

        {/* Display Posts */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition"
              >
                <span className="text-blue-400 text-sm">Post #{post.id}</span>

                <h2 className="text-xl font-semibold text-white mt-3 mb-3 capitalize">
                  {post.title}
                </h2>

                <p className="text-gray-400 leading-relaxed">{post.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
