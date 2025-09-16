import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useTypeCategoryStore from "../store/useTypeCategoryStore";

const TypeCategory = ({ category }) => {
  const { subCategories, loading, error, fetchTypeCategories } =
    useTypeCategoryStore();

  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (category) {
      fetchTypeCategories(category);
      setShowAll(false); // reset when switching category
    }
  }, [category, fetchTypeCategories]);

  return (
    <section className="bg-[#FAF9F6] py-12 text-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <h2 className="text-xl md:mt-10 md:text-4xl font-serif font-semibold mb-10 md:mb-20 text-gray-700 capitalize">
          <span className="text-[#8B5E3C]">{category}</span> Categories
        </h2>

        {/* Loading / Error */}
        {loading && <p className="text-gray-500">Loading categories...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {(showAll ? subCategories : subCategories.slice(0, 4)).map((cat) => (
            <Link
              key={cat._id}
              to={`/products/${cat.slug}`} // link to products of this sub-category
              className="text-center cursor-pointer hover:opacity-90 transition"
            >
              <img
                src={cat.image || "/placeholder.png"}
                alt={cat.name}
                className="w-full h-[350px] object-cover rounded-lg shadow"
              />
              <h3 className="mt-4 text-lg font-medium">{cat.name}</h3>
            </Link>
          ))}
        </div>

        {/* Toggle Button */}
        {subCategories.length > 4 && (
          <div className="mt-10 md:mt-16">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 border border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white transition rounded"
            >
              {showAll ? "Hide" : "View All"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TypeCategory;


// import React, { useState } from "react";

// const categoryProducts = {
//   women: [
//     { id: 1, name: "Elegant Dress", price: "$120", img: "/women.png" },
//     { id: 2, name: "Summer Top", price: "$45", img: "/women.png" },
//     { id: 3, name: "Stylish Heels", price: "$90", img: "/women.png" },
//     { id: 4, name: "Stylish Heels", price: "$90", img: "/women.png" },
//     { id: 5, name: "Stylish Heels", price: "$90", img: "/women.png" },
// ],
//   men: [
//     { id: 1, name: "Classic Shirt", price: "$60", img: "/men.png" },
//     { id: 2, name: "Casual Jacket", price: "$150", img: "/men.png" },
//     { id: 3, name: "Leather Shoes", price: "$110", img: "/men.png" },
//     { id: 4, name: "Leather Shoes", price: "$110", img: "/men.png" },
//     { id: 5, name: "Leather Shoes", price: "$110", img: "/men.png" },
//   ],
//   kids: [
//     { id: 1, name: "Cute T-Shirt", price: "$25", img: "/kids1.png" },
//     { id: 2, name: "Playtime Shorts", price: "$30", img: "/kids2.png" },
//     { id: 3, name: "Sneakers", price: "$40", img: "/kids3.png" },
//     { id: 4, name: "Sneakers", price: "$40", img: "/kids3.png" },
//     { id: 5, name: "Sneakers", price: "$40", img: "/kids3.png" },
//   ],
// };

// const TypeCategory = ({ category }) => {
//     const products = categoryProducts[category] || [];
    
//     const [showAll, setShowAll] = useState(false);

//   return (
//     <section className="bg-[#FAF9F6] py-12 md:pb-12 text-center">
//       <div className="max-w-7xl mx-auto px-6 lg:px-12">
//         {/* Heading */}
//         <h2 className="text-xl md:mt-10 md:text-4xl font-serif font-semibold mb-10 md:mb-20 text-gray-700">
//           <span className="text-[#8B5E3C]">{category}</span> Category
//         </h2>

//         {/* Products Grid */}
//          <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//         {(showAll ? products : products.slice(0, 4)).map((product) => (
//           <div key={product.id} className="text-center">
//             <img
//               src={product.img}
//               alt={product.name}
//               className="w-full h-[400px] object-cover"
//             />
//             <h3 className="mt-4 text-lg font-medium">{product.name}</h3>
        
//           </div>
//         ))}
//       </div>

//       {/* Toggle Button */}
//       <div className="mt-10 md:mt-16">
//         <button
//           onClick={() => setShowAll(!showAll)}
//           className="px-6 py-2 border border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white transition rounded"
//         >
//           {showAll ? "Hide" : "View All"}
//         </button>
//       </div>
//       </div>
//     </section>
//   );
// };

// export default TypeCategory;
