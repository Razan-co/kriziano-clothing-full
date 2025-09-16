import React from "react";
import { Link } from "react-router-dom";

const TypeBuySets = ({ images = { main: "", small: [] }, category }) => {
  const mainImage = images?.main || "";
  const smallImages = images?.small || [];

  return (
    <section className="bg-[#FAF9F6] pt-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-8">
          Buy <span className="text-[#8B5E3C]">Set’s</span>
        </h2>

        {/* Images layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left main image */}
          <div>
            {mainImage && (
              <img
                src={mainImage}
                alt="Main set"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Right small images (only first 3 shown) */}
          <div className="flex flex-col gap-6">
            {smallImages.slice(0, 3).map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Set ${idx}`}
                className="w-full h-[265px] object-cover"
              />
            ))}
          </div>
        </div>

        {/* Button — goes to product page */}
        <div className="flex justify-center mt-8">
          <Link
            to={`/product/${category?.toLowerCase()}`}
            className="px-4 py-2 border border-black text-sm hover:bg-black hover:text-white transition"
          >
            View All Set’s →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TypeBuySets;
