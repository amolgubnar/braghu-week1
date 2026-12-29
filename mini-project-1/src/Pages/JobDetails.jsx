import { Link, useParams } from "react-router-dom";
import jobs from "../data/jobs";

export default function JobDetails() {
  const { id } = useParams();

  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Job Not Found</h2>
        <Link to="/" className="text-blue-600 mt-4 inline-block">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/" className="text-blue-600 hover:underline">
        ← Back to Jobs
      </Link>

      <div className="bg-white border border-gray-200 rounded-xl p-8 mt-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-800">{job.title}</h1>

        <p className="text-gray-600 mt-3">{job.company}</p>

        <div className="flex flex-wrap gap-3 mt-5">
          <span className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg">
            {job.category}
          </span>

          <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg">
            {job.type}
          </span>
        </div>

        <div className="mt-8 space-y-3 text-gray-600">
          <p>
            <strong>Location:</strong> {job.location}
          </p>
          <p>
            <strong>Salary:</strong> {job.salary}
          </p>
        </div>

        <h2 className="text-xl font-bold mt-8 mb-3">Job Description</h2>

        <p className="text-gray-600 leading-relaxed">{job.description}</p>
      </div>
    </div>
  );
}
