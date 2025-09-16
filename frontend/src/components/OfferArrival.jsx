import { useEffect, useState } from "react";
import useArrivalStore from "../store/useArrivalStore";

export default function OfferArrival() {
  const { offerArrival, fetchOfferArrivals, loading, error } = useArrivalStore();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchOfferArrivals();
  }, [fetchOfferArrivals]);

  return (
    <section className="bg-[#FAF9F6] py-10 text-center">
      {/* Section Title */}
      <h2 className="text-xl md:mt-20 md:text-4xl font-serif font-semibold mb-10 md:mb-20 text-gray-700">
        Offer Arrivals
      </h2>

      {loading && <p className="text-gray-600">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Product Cards */}
      <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-10">
        {(showAll ? offerArrival : offerArrival.slice(0, 8)).map((product) => (
          <div key={product.id} className="text-start py-4 relative">
            <div className="relative">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-sm font-bold rounded">
                {product.offer} OFF
              </div>
            </div>
            <h3 className="mt-4 text-lg font-medium">{product.title}</h3>
          </div>
        ))}
      </div>

      {offerArrival.length > 8 && (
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

// export default function OfferArrival() {
//   // Dummy product data
//   const products = [
//     { id: 1, title: "Casual Wear", image: "new arrival1.png", offer: "60%" },
//     { id: 2, title: "Casual Wear", image: "new arrival1.png", offer: "50%" },
//     { id: 3, title: "Casual Wear", image: "new arrival1.png", offer: "40%" },
//     { id: 4, title: "Casual Wear", image: "new arrival1.png", offer: "70%" },
//     { id: 5, title: "Casual Wear", image: "new arrival1.png", offer: "60%" },
//     { id: 6, title: "Casual Wear", image: "new arrival1.png", offer: "50%" },
//     { id: 7, title: "Casual Wear", image: "new arrival1.png", offer: "40%" },
//     { id: 8, title: "Casual Wear", image: "new arrival1.png", offer: "70%" },
//     { id: 9, title: "Casual Wear", image: "new arrival1.png", offer: "60%" },
//     { id: 10, title: "Casual Wear", image: "new arrival1.png", offer: "50%" },
//   ];

//   const [showAll, setShowAll] = useState(false);

//   return (
//     <section className="bg-[#FAF9F6] py-10 text-center">
//       {/* Section Title */}
//       <h2 className="text-xl md:mt-20 md:text-4xl font-serif font-semibold mb-10 md:mb-20 text-gray-700">
//         Offer Arrivals
//       </h2>

//       {/* Product Cards */}
//       <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-10">
//         {(showAll ? products : products.slice(0, 8)).map((product) => (
//           <div key={product.id} className="text-start py-4 relative">
//             {/* Image with Offer Badge */}
//             <div className="relative">
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="w-full h-[400px] object-cover"
//               />
//               {/* Offer Badge */}
//               <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-sm font-bold rounded">
//                 {product.offer} OFF
//               </div>
//             </div>

//             <h3 className="mt-4 text-lg font-medium">{product.title}</h3>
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
