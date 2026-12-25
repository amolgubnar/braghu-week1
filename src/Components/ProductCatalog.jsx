import { useState } from "react";
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";

const products = [
  {
    id: 1,
    name: "iPhone 16",
    price: 70000,
    category: "Mobiles",
    description: "Powerful performance with an advanced camera.",
    image: "/Images/iphone.jpg",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    price: 65000,
    category: "Mobiles",
    description: "Premium design with a stunning display.",
    image: "/Images/Samsung.jpg",
  },
  {
    id: 3,
    name: "MacBook Air",
    price: 90000,
    category: "Laptops",
    description: "Lightweight laptop with smooth performance.",
    image: "/Images/Macbook.jpg",
  },
  {
    id: 4,
    name: "Dell Inspiron",
    price: 55000,
    category: "Laptops",
    description: "Reliable laptop for work and everyday use.",
    image: "/Images/DellLaptop.jpg",
  },
  {
    id: 5,
    name: "Sony Headphones",
    price: 8000,
    category: "Audio",
    description: "Enjoy clear sound with rich bass.",
    image: "/Images/Headphones.jpg",
  },
  {
    id: 6,
    name: "JBL Speaker",
    price: 4000,
    category: "Audio",
    description: "Portable speaker with powerful sound.",
    image: "/Images/BluetoothSpeaker.jpg",
  },
  {
    id: 7,
    name: "Samsung Watch",
    price: 12000,
    category: "Accessories",
    description: "Track your fitness and daily activities.",
    image: "/Images/SmartWatch.jpg",
  },
  {
    id: 8,
    name: "Wireless Mouse",
    price: 1000,
    category: "Accessories",
    description: "Comfortable wireless mouse for daily use.",
    image: "/Images/Mouse.jpg",
  },
];

export default function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter(
    (product) =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-2">Gadget Store</h1>
      <p className="text-center text-gray-500 mb-6">
        Find your favourite gadgets
      </p>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="block w-full max-w-md mx-auto p-3 border rounded-lg"
      />

      <CategoryFilter category={category} setCategory={setCategory} />

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center">No products found.</p>
        )}
      </div>
    </div>
  );
}
