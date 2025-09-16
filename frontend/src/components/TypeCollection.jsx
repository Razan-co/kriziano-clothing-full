import React from "react";
import { BsBoxSeam } from "react-icons/bs";
import { Link } from "react-router-dom";

const TypeCollection = ({ title, description, image, category }) => {
  return (
    <section className="bg-[#FAF9F6] py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-7xl font-serif font-bold text-gray-800">
            {title.split(" ")[0] + " "}
            <span className="text-[#8B5E3C]">{title.split(" ")[1]}</span>
          </h2>
          <p className="text-gray-600 mt-4 md:mt-10">{description}</p>
          <Link to={`/product/${category.toLowerCase()}`}>
            <button className="mt-10 px-6 py-2 border border-gray-800 flex items-center gap-2 mx-auto md:mx-0 hover:bg-gray-800 hover:text-white transition">
              View all <span className="text-lg">→</span>
            </button>
          </Link>
        </div>

        {/* Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src={image}
            alt={title}
            className="w-full max-w-md object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default TypeCollection;
