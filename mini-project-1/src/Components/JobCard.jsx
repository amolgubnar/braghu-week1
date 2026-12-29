import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>

        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {job.type}
        </span>
      </div>

      <p className="text-gray-600 mt-3">{job.company}</p>

      <div className="flex justify-between text-sm text-gray-500 mt-4">
        <span>{job.location}</span>
        <span>{job.salary}</span>
      </div>

      <Link
        to={`/jobs/${job.id}`}
        className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}
