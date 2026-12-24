export default function Card() {
  return (
    <div className="flex flex-col gap-4 w-full max-w-md mx-auto my-10 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition">
      {/* Job details */}
      <div>
        <span className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full">
          Technology
        </span>

        <h3 className="text-xl font-bold mt-3 text-gray-800">
          Frontend Developer
        </h3>

        <p className="text-gray-500 mt-1">Google</p>
      </div>

      {/* Job description */}
      <p className="text-gray-600 leading-relaxed">
        We need a frontend developer who knows React, JavaScript and basic web
        development.
      </p>

      {/* Location and other details */}
      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
        <p>Location: Pune</p>
        <p>Job Type: Full Time</p>
        <p>Salary: 5 - 8 LPA</p>
        <p>Experience: 0 - 2 Years</p>
      </div>

      {/* Apply and save buttons */}
      <div className="flex flex-wrap gap-3 mt-2">
        <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500">
          Apply Now
        </button>

        <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500">
          Save Job
        </button>
      </div>
    </div>
  );
}
