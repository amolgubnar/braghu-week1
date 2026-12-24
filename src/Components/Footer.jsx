export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 py-10">
      {/* Footer information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Website information */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400 mb-3">JobBoard</h2>

          <p className="text-gray-400 leading-relaxed">
            Find jobs, explore companies and take the next step in your career.
          </p>
        </div>

        {/* Links for job Seekers */}
        <div>
          <h3 className="text-lg font-semibold mb-3">For Job Seekers</h3>

          <div className="flex flex-col gap-2 text-gray-400">
            <a
              href="/jobs"
              className="hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Browse Jobs
            </a>
            <a
              href="/companies"
              className="hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Explore Companies
            </a>
            <a
              href="/career"
              className="hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Career Advice
            </a>
          </div>
        </div>

        {/* Links for employers */}
        <div>
          <h3 className="text-lg font-semibold mb-3">For Employers</h3>

          <div className="flex flex-col gap-2 text-gray-400">
            <a
              href="/post-job"
              className="hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Post a Job
            </a>
            <a
              href="/pricing"
              className="hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Pricing
            </a>
            <a
              href="/contact"
              className="hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Copyright section*/}
      <div className="max-w-6xl mx-auto mt-10 pt-5 border-t border-gray-700 flex flex-col sm:flex-row justify-between gap-3 text-sm text-gray-400">
        <p>© 2026 JobBoard. All rights reserved.</p>
        <p>Privacy Policy | Terms & Conditions</p>
      </div>
    </footer>
  );
}
