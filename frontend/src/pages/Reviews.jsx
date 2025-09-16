import React, { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import useReviewStore from "../store/useReviewStore";

const Reviews = () => {
  const { reviews, fetchReviews, visibleCount, showAllReviews, loading, error } =
    useReviewStore();

 useEffect(() => {
  fetchReviews();
}, [fetchReviews]);


  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800">
         Reviews
      </h2>

      {/* Loading State */}
      {loading && <p className="text-gray-500">Loading reviews...</p>}

      {/* Error State */}
      {error && <p className="text-red-500">{error}</p>}

      {/* Reviews List */}
      {!loading &&
        !error &&
        reviews.slice(0, visibleCount).map((rev) => (
          <div
            key={rev._id || rev.id}
            className="border-b pb-4 sm:pb-6 last:border-b-0 mb-4"
          >
            <div className="flex items-center mb-2">
              <img
                src={rev.avatar || "https://i.pravatar.cc/40"}
                alt={rev.name}
                className="w-10 h-10 rounded-full mr-3"
              />
              <div>
                <p className="font-medium text-gray-800">{rev.name}</p>
                <p className="text-xs text-gray-500">
                  {rev.date} at {rev.time}
                </p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    index < rev.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-gray-700 text-sm sm:text-base">{rev.review}</p>
          </div>
        ))}

      {/* Show More Button */}
      {visibleCount < reviews.length && (
        <div className="text-center mt-4">
          <button
            onClick={showAllReviews}
            className="text-yellow-500 font-medium hover:underline"
          >
            Show More Reviews
          </button>
        </div>
      )}
    </div>
  );
};

export default Reviews;
