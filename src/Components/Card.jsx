export default function Card() {
  return (
    <div className="job-card">
      <div className="job-info">
        <span className="job-category">Technology</span>
        <h3>Frontend Developer</h3>
        <p className="company">Google</p>
      </div>

      <p className="job-description">
        We need a frontend developer who knows React, JavaScript and basic web
        development.
      </p>

      <div className="job-details">
        <p>Location: Pune</p>
        <p>Job Type: Full Time</p>
        <p>Salary: 5 - 8 LPA</p>
        <p>Experience: 0 - 2 Years</p>
      </div>

      <div className="card-buttons">
        <button>Apply Now</button>
        <button>Save Job</button>
      </div>
    </div>
  );
}
