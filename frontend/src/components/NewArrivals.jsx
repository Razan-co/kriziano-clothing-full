import { useEffect, useState } from "react";
import useArrivalStore from "../store/useArrivalStore";

export default function NewArrivals() {
  const { newArrival, fetchNewArrivals, loading, error } = useArrivalStore();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchNewArrivals();
  }, [fetchNewArrivals]);

  return (
    <section className="bg-[#FAF9F6] py-10 text-center">
      {/* Banner Image */}
      <div className="w-full mx-auto mb-12">
        <img
          src="/arrival.png"
          alt="New Arrival Banner"
          className="w-full h-auto object-cover shadow-md"
        />
      </div>

      {/* Section Title */}
      <h2 className="text-xl md:mt-20 md:text-4xl font-serif font-semibold mb-10 md:mb-20 text-gray-700">
        New Arrivals
      </h2>

      {loading && <p className="text-gray-600">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Product Cards */}
      <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-10">
        {(showAll ? newArrival : newArrival.slice(0, 4)).map((product) => (
          <div key={product.id} className="text-center">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-[400px] object-cover rounded-lg"
            />
            <h3 className="mt-4 text-lg font-medium">{product.title}</h3>
            <p className="text-gray-700 text-sm">{product.price}</p>
          </div>
        ))}
      </div>

      {newArrival.length > 4 && (
        <div className="mt-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 border border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white transition rounded"
          >
            {showAll ? "Hide" : "View All"}
          </button>
        </div>
      )}
    </section>
  );
}


// import { useState } from "react";

// export default function NewArrivals() {
//   // Dummy product data
//   const products = [
//     { id: 1, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 2, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 3, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 4, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 5, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 6, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 7, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 8, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 9, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//     { id: 10, title: "Casual Wear", price: "₹ 1499", image: "new arrival1.png" },
//   ];

//   const [showAll, setShowAll] = useState(false);

//   return (
//     <section className="bg-[#FAF9F6] py-10 text-center">
//       {/* Banner Image */}
//       <div className="w-full mx-auto mb-12">
//         <img
//           src="/arrival.png"
//           alt="New Arrival Banner"
//           className="w-full h-auto object-cover shadow-md"
//         />
//       </div>

//       {/* Section Title */}
//       <h2 className="text-xl md:mt-20 md:text-4xl font-serif font-semibold mb-10 md:mb-20 text-gray-700">
//         New Arrivals
//       </h2>

//       {/* Product Cards */}
//       <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-10">
//         {(showAll ? products : products.slice(0, 4)).map((product) => (
//           <div key={product.id} className="text-center">
//             <img
//               src={product.image}
//               alt={product.title}
//               className="w-full h-[400px] object-cover rounded-lg"
//             />
//             <h3 className="mt-4 text-lg font-medium">{product.title}</h3>
//             <p className="text-gray-700 text-sm">{product.price}</p>
//           </div>
//         ))}
//       </div>

//       {/* Toggle Button */}
//       <div className="mt-10">
//         <button
//           onClick={() => setShowAll(!showAll)}
//           className="px-6 py-2 border border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white transition rounded"
//         >
//           {showAll ? "Hide" : "View All"}
//         </button>
//       </div>
//     </section>
//   );
// }
