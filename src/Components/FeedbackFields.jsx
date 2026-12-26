export default function FeedbackFields({ formData, errors, handleChange }) {
  const fields = [
    { name: "name", label: "Full Name", placeholder: "Enter your name" },
    { name: "email", label: "Email", placeholder: "Enter your email" },
    {
      name: "subject",
      label: "Subject",
      placeholder: "Enter feedback subject",
    },
  ];

  return (
    <>
      {fields.map((field) => (
        <div key={field.name}>
          <label className="block text-white mb-2">{field.label}</label>
          <input
            type={field.name === "email" ? "email" : "text"}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />
          {errors[field.name] && (
            <p className="text-red-400 text-sm mt-1">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <div>
        <label className="block text-white mb-2">Feedback Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your feedback..."
          rows="4"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700"
        />
        {errors.message && (
          <p className="text-red-400 text-sm mt-1">{errors.message}</p>
        )}
      </div>
    </>
  );
}
