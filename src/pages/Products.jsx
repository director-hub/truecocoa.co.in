import React, { useState } from "react";

const products = [
  { name: "99% Dark Chocolate", price: 249 },
  { name: "70% Dark Chocolate", price: 249 },
  { name: "70% Dark Chocolate with Sugarless", price: 249 },
  { name: "50% Dark Chocolate", price: 249 },
  { name: "50% Dark Chocolate with Sugarless", price: 249 },
  { name: "Honeypokey Crunch", price: 249 },
  { name: "Cashew Chocolate", price: 249 },
  { name: "Cashew Chocolate with Sugarless", price: 249 },
  { name: "Milk Chocolate", price: 249 },
  { name: "Milk Chocolate with Sugarless", price: 249 },
  { name: "White Chocolate", price: 249 },
  { name: "White Chocolate with Sugarless", price: 249 },
  { name: "Roasted Almonds", price: 249 },
  { name: "Roasted Almonds with Sugarless", price: 249 },
];

export default function Products() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(product.name + " added to cart!");
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-[#602020]">Shop Our Chocolate Bars</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
            <img src="/images/logo.png" alt={p.name} className="w-20 h-20 mb-2" />
            <h3 className="font-semibold text-[#602020] mb-2">{p.name}</h3>
            <div className="font-bold text-[#8a3c27] mb-2">₹{p.price}/-</div>
            <button
              className="bg-[#602020] text-white px-4 py-1 rounded hover:bg-[#8a3c27] transition"
              onClick={() => addToCart(p)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}