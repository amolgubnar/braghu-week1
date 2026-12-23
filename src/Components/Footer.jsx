export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-section">
        <h2>JobBoard</h2>
        <p>
          Find jobs, explore companies and take the next step in your career.
        </p>
      </div>

      <div className="footer-section">
        <h3>For Job Seekers</h3>
        <a href="/jobs">Browse Jobs</a>
        <a href="/companies">Explore Companies</a>
        <a href="/career">Career Advice</a>
      </div>

      <div className="footer-section">
        <h3>For Employers</h3>
        <a href="/post-job">Post a Job</a>
        <a href="/pricing">Pricing</a>
        <a href="/contact">Contact Us</a>
      </div>

      <div className="footer-bottom">
        <p>© 2026 JobBoard. All rights reserved.</p>
        <p>Privacy Policy | Terms & Conditions</p>
      </div>
    </footer>
  );
}
