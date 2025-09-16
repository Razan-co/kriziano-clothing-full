import React from "react";
import { Link } from "react-router-dom";

export default function TypeBudgetCollection({ category }) {
  // Category-specific prices
  const budgetData = {
    women: [{ price: 299 }, { price: 599 }, { price: 799 }],
    men: [{ price: 399 }, { price: 699 }, { price: 999 }],
    kids: [{ price: 199 }, { price: 399 }, { price: 599 }],
  };

  const budgetItems = budgetData[category] || budgetData.women;

  return (
    <section className="bg-[#FAF9F6] py-10 md:py-16">
      {/* Heading */}
      <h2 className="text-2xl md:text-4xl font-serif font-semibold text-center mb-10 md:mb-20">
        <span className="text-[#8B5E3C]">Budget</span>{" "}
        <span className="text-black">Collection</span>
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 px-6">
        {budgetItems.map((item, idx) => (
          <div
            key={idx}
            className="border rounded shadow-md overflow-hidden bg-white hover:shadow-2xl transition duration-300 ease-in-out"
          >
            {/* Top Section */}
            <div className="p-6 text-center">
              <p className="uppercase tracking-widest text-gray-600 text-sm">
                Dresses <span className="font-bold">Under</span>
              </p>
              <h3 className="text-5xl font-bold text-gray-800 mt-2">
                {item.price}
              </h3>
            </div>

            {/* Bottom Section */}
            <div className="bg-gradient-to-b from-gray-200/50 to-gray-700 text-white p-6 text-center">
              <p className="text-xl mb-6 tracking-wide">
                Stay stylish without breaking the bank
              </p>
              <Link
                to={`/product/${category}?budget=Under ${item.price}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm border border-white text-white hover:bg-white hover:text-gray-800 transition duration-300 ease-in-out mx-auto"
              >
                View <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
