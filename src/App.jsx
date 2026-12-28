import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import { Home, About, Details, Contact, NotFound } from "./Components/Pages";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950 text-white">
        <nav className="bg-gray-900 border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
            <h2 className="text-xl font-bold text-blue-400">MyWebsite</h2>

            <div className="flex gap-5 text-sm">
              <Link to="/" className="hover:text-blue-400">
                Home
              </Link>
              <Link to="/about" className="hover:text-blue-400">
                About
              </Link>
              <Link to="/details/101" className="hover:text-blue-400">
                Details
              </Link>
              <Link to="/contact" className="hover:text-blue-400">
                Contact
              </Link>
            </div>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto px-6 py-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="text-center text-gray-500 border-t border-gray-800 py-5 mt-10">
          © 2026 MyWebsite. All rights reserved.
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
