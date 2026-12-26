export default function SuccessModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-5">
      <div className="bg-gray-900 p-8 rounded-xl text-center">
        <h2 className="text-2xl text-white font-bold">Feedback Submitted!</h2>

        <p className="text-gray-400 mt-3">
          Thank you for sharing your feedback.
        </p>

        <button
          onClick={onClose}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg mt-5"
        >
          Close
        </button>
      </div>
    </div>
  );
}
