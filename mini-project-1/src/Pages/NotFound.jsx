import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-5xl font-bold text-gray-800">404</h1>

      <p className="text-gray-600 mt-4">Page not found.</p>

      <Link to="/" className="inline-block mt-6 text-blue-600 hover:underline">
        Return to Home
      </Link>
    </div>
  );
}
