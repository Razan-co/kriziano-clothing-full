import React, { useState } from "react";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import useReviewStore from "../store/useReviewStore";

const AddReview = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [comment, setComment] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const addReview = useReviewStore((state) => state.addReview);

const handleSubmit = async (e) => {
  e.preventDefault();

  await addReview({
    name: "Guest User",
    review: comment,
    rating,
  });

  setRating(0);
  setComment("");
  setShowPopup(true);
  setTimeout(() => setShowPopup(false), 2000);
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl p-6 sm:p-8 relative">
        <h2 className="text-center text-lg sm:text-xl md:text-2xl font-semibold mb-4">
          Add Reviews
        </h2>

        {/* Star Rating */}
        <div className="flex justify-center mb-4">
          {[...Array(5)].map((_, index) => {
            const starValue = index + 1;
            return (
              <FaStar
                key={index}
                className={`w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 cursor-pointer transition-colors duration-200 ${
                  starValue <= (hover || rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
                onClick={() => setRating(starValue)}
                onMouseEnter={() => setHover(starValue)}
                onMouseLeave={() => setHover(null)}
              />
            );
          })}
        </div>

        {/* Comment Box */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <textarea
            className="w-full border border-gray-300 rounded-md p-3 sm:p-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
            placeholder="Write your comment..."
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 sm:py-3 rounded-md transition text-sm sm:text-base"
          >
            Submit Review
          </button>
        </form>
      </div>

      {/* Center Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 flex flex-col items-center animate-fadeIn w-full max-w-xs sm:max-w-sm">
            <FaCheckCircle className="text-green-600 w-10 h-10 sm:w-12 sm:h-12 mb-3" />
            <p className="text-base sm:text-lg font-medium text-gray-800 text-center">
              Review Submitted!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddReview;