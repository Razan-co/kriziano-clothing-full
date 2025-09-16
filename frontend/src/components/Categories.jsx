
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useCategoryStore from "../store/useCategoryStore";


const Categories = () => {
  const { categories, loading, error, fetchCategories } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <section className="bg-[#FAF9F6] pt-10 md:pt-20 text-center">
      <h2 className="text-2xl md:text-4xl font-serif font-semibold mb-5 md:mb-20 text-gray-700">
        Find By Categories
      </h2>

      {/* Loading / Error */}
      {loading && <p className="text-gray-500">Loading categories...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Categories grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 px-6">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            to={`/type/${cat.slug}`} // assuming API returns slug like "men", "women", "kids"
            className="cursor-pointer hover:opacity-90 transition"
          >
            {/* Heading (above image) */}
            <h3 className="mb-4 text-xl md:text-2xl py-4 font-serif">{cat.name}</h3>
            <img
              src={cat.image} // API should give image URL, fallback if needed
              alt={cat.name}
              className="w-full h-[350px] object-cover"
            />
          </Link>
        ))}
      </div>

      {/* Description */}
      <div className="max-w-6xl mx-auto mt-20 px-6 py-0 md:py-20">
        <h3 className="text-xl md:text-3xl font-semibold mb-6">
          Shop Affordable Premium Clothing Online
        </h3>
        <p className="text-sm md:text-xl leading-relaxed">
          We're well-known for our leggings and sets in addition to our leggings and sets under $10.
          Take a look at our affordable women's online clothing and you'll find something to fit
          every need and budget. People will wonder how you're keeping up with the current styles.
          You'll marvel at our amazing deals and score clothing that's right in line with the latest
          trends.
        </p>
      </div>
    </section>
  );
};

export default Categories;


// import React from 'react'
// import { Link } from 'react-router-dom'

// const Categories = () => {
//   return (
//      <section className="bg-[#FAF9F6] pt-10 md:pt-20 text-center">
//   <h2 className="text-2xl md:text-4xl font-serif font-semibold mb-5 md:mb-20 text-gray-700">
//     Find By Categories
//   </h2>

//   <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 px-6">
//     {/* Men (heading above image always) */}
//     <Link to="/type/men" className="cursor-pointer hover:opacity-90 transition">
//           <h3 className="mb-4 text-xl md:text-2xl py-4 font-serif">Men</h3>
//           <img src="/men.png" alt="Men" className="w-full h-[350px] object-cover" />
//         </Link>

//         {/* Women */}
//         <Link to="/type/women" className="flex flex-col cursor-pointer hover:opacity-90 transition">
//           <h3 className="mb-4 text-xl md:text-2xl py-4 font-serif order-1 md:order-2">Women</h3>
//           <img src="/women.png" alt="Women" className="w-full h-[350px] object-cover order-2 md:order-1" />
//         </Link>

//         {/* Kids */}
//         <Link to="/type/kids" className="cursor-pointer hover:opacity-90 transition">
//           <h3 className="mb-4 text-xl md:text-2xl py-4 font-serif">Kids</h3>
//           <img src="/kids.png" alt="Kids" className="w-full h-[350px] object-cover" />
//         </Link>
//   </div>

//   {/* Description */}
//   <div className="max-w-6xl mx-auto mt-20 px-6 py-0 md:py-20">
//     <h3 className="text-xl md:text-3xl font-semibold mb-6">
//       Shop Affordable Premium Clothing Online
//     </h3>
//     <p className="text-sm md:text-xl leading-relaxed">
//       We're well-known for our leggings and sets in addition to our leggings and sets under $10.
//       Take a look at our affordable women's online clothing and you'll find something to fit
//       every need and budget. People will wonder how you're keeping up with the current styles.
//       You'll marvel at our amazing deals and score clothing that's right in line with the latest
//       trends.
//     </p>
//   </div>
// </section>
//   )
// }

// export default Categories
