export default function ProductCard({ product }) {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover"
        />
      </div>

      <div className="p-5">
        <h2 className="text-lg font-semibold text-white">{product.name}</h2>

        <p className="text-blue-400 font-bold text-xl mt-2">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <p className="text-gray-300 text-sm mt-2">{product.description}</p>

        <p className="text-gray-400 text-sm mt-2">{product.category}</p>
      </div>
    </div>
  );
}
