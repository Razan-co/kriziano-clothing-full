// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaHeart,
  FaShoppingBag,
  FaChevronDown,
  FaChevronUp,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import useProductStore from "../store/useProductStore";
import { useCartStore } from "../store/useCartStore";
import useFavoriteStore from "../store/useFavoriteStore";
import Reviews from "./Reviews";

const ProductDescription = ({ description }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-gray-200 py-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-semibold text-base sm:text-lg">
          Description & Fit
        </h3>
        {open ? <FaChevronUp /> : <FaChevronDown />}
      </div>
      <div className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
        {description.short}
      </div>
      {open && (
        <div className="mt-4 text-gray-700 space-y-3 text-sm sm:text-base leading-relaxed">
          {description.long}
        </div>
      )}
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const { products, fetchProductById } = useProductStore();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Zustand stores
  const { addToCart, cart } = useCartStore();
  const { favorites, addToFavorite, removeFromFavorite } = useFavoriteStore();

  useEffect(() => {
    const existingProduct = products.find((p) => p.id === Number(id));
    if (existingProduct) {
      setProduct(existingProduct);
      setIsFavorite(favorites.some((f) => f.id === existingProduct.id));
    } else {
      fetchProductById(id).then(() => {
        const fetched = products.find((p) => p.id === Number(id));
        setProduct(fetched);
        setIsFavorite(favorites.some((f) => f.id === fetched.id));
      });
    }
  }, [id, products, fetchProductById, favorites]);

  if (!product) return <p className="p-6">Loading...</p>;

  const productImages = [product.image_url]; // Can extend for multiple images

  const handlePrev = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  const handleNext = () =>
    setCurrentIndex((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }

    const existingItem = cart.find(
      (item) => item.id === product.id && item.size === selectedSize
    );

    if (existingItem) {
      // Increase quantity if already exists
      addToCart({
        ...existingItem,
        qty: existingItem.qty + 1,
      });
    } else {
      addToCart({
        id: product.id,
        name: product.name,
        image: product.image_url,
        price: product.price,
        qty: 1,
        size: selectedSize,
        color: product.color || "Default",
      });
    }

    alert("Product added to cart!");
  };

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorite(product.id);
      setIsFavorite(false);
    } else {
      addToFavorite({
        id: product.id,
        name: product.name,
        img: product.image_url,
        price: product.price,
        quantity: 1,
        size: selectedSize || "",
      });
      setIsFavorite(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {/* Left: Product Image */}
          <div className="relative">
            <img
              src={productImages[currentIndex]}
              alt={product.name}
              className="rounded-lg shadow-md w-full h-64 sm:h-80 md:h-[500px] object-cover"
            />
            {productImages.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute top-1/2 left-2 sm:left-3 -translate-y-1/2 p-1 sm:p-2 bg-white rounded-full shadow hover:bg-gray-100"
                >
                  <FaChevronLeft size={16} className="sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute top-1/2 right-2 sm:right-3 -translate-y-1/2 p-1 sm:p-2 bg-white rounded-full shadow hover:bg-gray-100"
                >
                  <FaChevronRight size={16} className="sm:w-5 sm:h-5" />
                </button>
              </>
            )}
            {productImages.length > 1 && (
              <div className="flex justify-center mt-3 gap-2">
                {productImages.map((_, index) => (
                  <span
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full cursor-pointer ${
                      currentIndex === index ? "bg-gray-800" : "bg-gray-400"
                    }`}
                  ></span>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3">
                  {product.name}
                </h2>
              </div>
              <button
                className="p-1 sm:p-2 border rounded-full hover:bg-gray-100 cursor-pointer"
                onClick={handleToggleFavorite}
              >
                <FaHeart
                  size={18}
                  className={isFavorite ? "text-red-500" : "text-gray-600"}
                />
              </button>
            </div>

            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mt-3">
              ₹ {product.price}
            </p>

            {/* Sizes */}
            <div className="mt-5">
              <p className="font-medium text-sm sm:text-base">Sizes</p>
              <div className="flex flex-wrap gap-2 sm:gap-3 mt-2">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 border rounded text-xs sm:text-sm ${
                      selectedSize === size
                        ? "bg-gray-800 text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Bag */}
            <button
              className="w-full mt-6 cursor-pointer flex items-center justify-center gap-2 bg-gray-800 text-white py-2 sm:py-3 rounded hover:bg-gray-700 text-sm sm:text-base"
              onClick={handleAddToCart}
            >
              <FaShoppingBag size={18} className="sm:w-5 sm:h-5" />
              Add to Bag
            </button>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-8 sm:mt-10">
          <ProductDescription
            description={{
              short: product.description,
              long: product.description,
            }}
          />
        </div>

        {/* Reviews */}
        <div className="mt-8 sm:mt-10">
          <div className="border-t border-gray-300 pt-4 sm:pt-6 mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
              Reviews
            </h3>
          </div>
          <Reviews />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
