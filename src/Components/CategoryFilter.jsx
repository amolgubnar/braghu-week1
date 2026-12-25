export default function CategoryFilter({ category, setCategory }) {
  const categories = ["All", "Mobiles", "Laptops", "Audio", "Accessories"];

  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`px-5 py-2 rounded-full border ${
            category === item
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700 hover:bg-blue-50"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
