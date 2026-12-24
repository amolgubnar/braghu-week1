export default function Header() {
  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 px-6 py-5 bg-white shadow-md">
      {/* Website logo */}
      <div>
        <h2 className="text-2xl font-bold text-blue-600">JobBoard</h2>
        <p className="text-sm text-gray-500">
          Find the right job for your future
        </p>
      </div>

      {/* Navigation links */}
      <nav className="flex flex-wrap gap-5 text-gray-700">
        <a
          href="/"
          className="hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Home
        </a>
        <a
          href="/jobs"
          className="hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Find Jobs
        </a>
        <a
          href="/companies"
          className="hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Companies
        </a>
        <a
          href="/about"
          className="hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          About Us
        </a>
      </nav>

      {/* Login and signup buttons */}
      <div className="flex flex-wrap gap-3">
        <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-500">
          Login
        </button>

        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500">
          Sign Up
        </button>

        <button className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus-visible:ring-2 focus-visible:ring-blue-500">
          Post a Job
        </button>
      </div>
    </header>
  );
}
