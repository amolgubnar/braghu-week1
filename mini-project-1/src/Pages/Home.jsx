import { useState } from "react";
import { useLocation } from "react-router-dom";
import jobs from "../data/jobs";
import JobCard from "../Components/JobCard";

export default function Home() {
  const { pathname } = useLocation();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || job.category === category;
    const matchesType = type === "All" || job.type === type;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="bg-gray-50">
      {pathname === "/" && (
        <section className="bg-gradient-to-r from-blue-900 to-blue-600 text-white text-center px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold">
            Find Your Next Opportunity
          </h1>

          <p className="mt-5 text-blue-100 text-lg">
            Discover jobs, explore careers and take the next step in your
            professional journey.
          </p>

          <a
            href="#jobs"
            className="inline-block mt-7 bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Explore Jobs
          </a>
        </section>
      )}

      <main id="jobs" className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <input
            type="text"
            placeholder="Search job, company or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="md:col-span-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
          >
            <option value="All">All Categories</option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Data">Data</option>
          </select>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
          >
            <option value="All">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Available Jobs</h2>
          <p className="text-gray-500">{filteredJobs.length} jobs found</p>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl">
            <h3 className="text-xl font-semibold text-gray-700">
              No jobs found
            </h3>
            <p className="text-gray-500 mt-2">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
