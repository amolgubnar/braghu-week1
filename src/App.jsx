import { useState } from "react";
import FeedbackForm from "./Components/FeedbackForm";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  return (
    <FeedbackForm
      formData={formData}
      setFormData={setFormData}
      errors={errors}
      setErrors={setErrors}
      submitted={submitted}
      setSubmitted={setSubmitted}
    />
  );
}

export default App;
