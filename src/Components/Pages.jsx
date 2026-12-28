import { Link, useParams } from "react-router-dom";

export function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>

      <p className="text-gray-400 mb-8">
        Explore different pages using React Router.
      </p>

      <Link
        to="/about"
        className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Learn More
      </Link>
    </div>
  );
}

export function About() {
  return (
    <div className="bg-gray-900 p-8 rounded-xl">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>

      <p className="text-gray-400 leading-7">
        This website is created using React.js and React Router DOM. It
        demonstrates multi-page navigation and dynamic routing.
      </p>
    </div>
  );
}

export function Details() {
  const { id } = useParams();

  return (
    <div className="bg-gray-900 p-8 rounded-xl max-w-lg">
      <span className="text-blue-400 text-sm">ITEM DETAILS</span>

      <h1 className="text-3xl font-bold mt-3 mb-4">Details Page</h1>

      <div className="bg-gray-800 p-5 rounded-lg">
        <p className="text-gray-400">Selected Item ID</p>
        <p className="text-2xl font-bold mt-2">{id}</p>
      </div>

      <p className="text-gray-400 mt-5">
        This ID is received dynamically from the URL using useParams().
      </p>

      <Link to="/" className="text-blue-400 underline mt-5 inline-block">
        Back to Home
      </Link>
    </div>
  );
}

export function Contact() {
  return (
    <div className="bg-gray-900 p-8 rounded-xl max-w-lg">
      <h1 className="text-3xl font-bold mb-5">Contact Us</h1>

      <p className="text-gray-400 mb-3">
        Have any questions? Get in touch with us.
      </p>

      <p className="text-blue-400">Email: contact@example.com</p>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-6xl font-bold text-blue-500 mb-4">404</h1>

      <h2 className="text-2xl font-semibold mb-3">Page Not Found</h2>

      <p className="text-gray-400 mb-6">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </div>
  );
}
