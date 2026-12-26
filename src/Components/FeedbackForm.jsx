import FeedbackFields from "./FeedbackFields";
import SuccessModal from "./SuccessModal";

export default function FeedbackForm({
  formData,
  setFormData,
  errors,
  setErrors,
  submitted,
  setSubmitted,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address";

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";

    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-gray-900 p-8 rounded-2xl space-y-5"
      >
        <h1 className="text-3xl text-white font-bold text-center">
          We'd Love Your Feedback
        </h1>

        <p className="text-gray-400 text-center">
          Share your thoughts and help us improve.
        </p>

        <FeedbackFields
          formData={formData}
          errors={errors}
          handleChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Submit Feedback
        </button>
      </form>

      {submitted && <SuccessModal onClose={handleClose} />}
    </div>
  );
}
