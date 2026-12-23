export default function Header() {
  return (
    <header className="header">
      <div className="logo-section">
        <h2>JobBoard</h2>
        <p>Find the right job for your future</p>
      </div>

      <nav>
        <a href="/">Home</a>
        <a href="/jobs">Find Jobs</a>
        <a href="/companies">Companies</a>
        <a href="/about">About Us</a>
      </nav>

      <div className="header-buttons">
        <button>Login</button>
        <button>Sign Up</button>
        <button>Post a Job</button>
      </div>
    </header>
  );
}
