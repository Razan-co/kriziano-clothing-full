import React, { useEffect, useState } from "react";
import {
  FaHeart,
  FaChevronDown,
  FaChevronUp,
  FaHome,
  FaFilter,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation, useParams } from "react-router-dom";
import useProductStore from "../store/useProductStore";

export default function ProductPage() {
  const {
    products,
    likedProducts,
    minPrice,
    maxPrice,
    openFilter,
    showFilters,
    toggleShowFilters,
    toggleFilter,
    setMinPrice,
    setMaxPrice,
    toggleLike,
    toggleSize,
    selectedSizes,
    selectedRating,
    setRating,
    fetchProducts,
    loading,
    error,

    // New store states
    selectedCategory,
    setCategory,
    selectedBudget,
    setBudget,
  } = useProductStore();

  const budgetOptions = {
    Men: ["Under 399", "Under 699", "Under 999"],
    Women: ["Under 299", "Under 599", "Under 799"],
    Kids: ["Under 199", "Under 399", "Under 599"],
  };

  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);
  const { type } = useParams();

  const queryParams = new URLSearchParams(location.search);
  const budget = queryParams.get("budget");

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  //   useEffect(() => {
  //     fetchProducts();
  //   }, [fetchProducts]);
  useEffect(() => {
    if (type) {
      setCategory(type.charAt(0).toUpperCase() + type.slice(1));
    }
    if (budget) {
      setBudget(budget); // e.g. "Under 299"
    }
    fetchProducts();
  }, [type, budget, fetchProducts, setCategory, setBudget]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      {/* Breadcrumb */}
      <div className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6 flex flex-wrap items-center gap-1">
        <Link to="/">
          <FaHome className="text-gray-600 cursor-pointer" />
        </Link>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
          const displayName = name
            .replace(/-/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase());
          return (
            <span key={routeTo} className="flex items-center gap-1">
              <span className="mx-1">&gt;</span>
              <Link to={routeTo} className="hover:text-blue-600">
                {displayName}
              </Link>
            </span>
          );
        })}
      </div>

      {/* Mobile Filter Button */}
      <div className="flex justify-start mb-4 md:hidden">
        <button
          className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg shadow"
          onClick={() => setMobileFilterOpen(true)}
        >
          <FaFilter /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
        {/* Sidebar Filter - Desktop */}
        <aside className="hidden md:block bg-white p-3 sm:p-4 rounded-lg shadow-sm min-h-[700px] overflow-y-auto">
          <FilterContent
            showFilters={showFilters}
            toggleShowFilters={toggleShowFilters}
            openFilter={openFilter}
            toggleFilter={toggleFilter}
            minPrice={minPrice}
            maxPrice={maxPrice}
            setMinPrice={setMinPrice}
            setMaxPrice={setMaxPrice}
            selectedSizes={selectedSizes}
            toggleSize={toggleSize}
            selectedRating={selectedRating}
            setRating={setRating}
            selectedCategory={selectedCategory}
            setCategory={setCategory}
            selectedBudget={selectedBudget}
            setBudget={setBudget}
            budgetOptions={budgetOptions[selectedCategory] || []}
          />
        </aside>

        {/* Product Grid */}
        <main className="md:col-span-3 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {loading && <p className="col-span-full text-center">Loading...</p>}
          {error && (
            <p className="col-span-full text-center text-red-500">{error}</p>
          )}
          {!loading && products.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No products found
            </p>
          )}

          {products.map((p) => (
            <Link
              to={`/product/${p.id}`}
              key={p.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col relative h-[250px] sm:h-[300px] hover:shadow-md transition-shadow"
            >
              <div className="w-full h-36 sm:h-48 md:h-44 lg:h-52 flex-shrink-0">
                <img
                  src={p.image_url}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                className="absolute top-2 right-2 p-1 sm:p-2 rounded-full shadow hover:bg-gray-100 z-10"
                onClick={(e) => {
                  e.preventDefault();
                  toggleLike(p.id);
                }}
              >
                <FaHeart
                  className={`${
                    likedProducts.includes(p.id)
                      ? "text-red-500"
                      : "text-gray-600"
                  }`}
                />
              </button>

              <div className="p-2 sm:p-3 md:p-4 flex flex-col flex-grow">
                <h3 className="font-medium text-gray-800 text-xs sm:text-sm md:text-base truncate">
                  {p.name}
                </h3>
                <p className="text-gray-500 text-[10px] sm:text-xs md:text-sm mt-1 line-clamp-2">
                  {p.description}
                </p>
                <p className="text-gray-900 font-semibold mt-auto text-xs sm:text-sm md:text-base">
                  ₹ {p.price}
                </p>
              </div>
            </Link>
          ))}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={() => setMobileFilterOpen(false)}
          ></div>

          {/* Drawer */}
          <div
            className="relative w-72 max-w-xs bg-white h-full p-4 shadow-lg transform transition-transform duration-300 overflow-y-auto"
            onClick={(e) => e.stopPropagation()} // Prevent clicks inside drawer from closing it
          >
            <button
              className="absolute top-3 right-3 text-gray-600"
              onClick={() => setMobileFilterOpen(false)}
            >
              <FaTimes size={20} />
            </button>

            <FilterContent
              showFilters={showFilters}
              toggleShowFilters={toggleShowFilters}
              openFilter={openFilter}
              toggleFilter={toggleFilter}
              minPrice={minPrice}
              maxPrice={maxPrice}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
              selectedSizes={selectedSizes}
              toggleSize={toggleSize}
              selectedRating={selectedRating}
              setRating={setRating}
              selectedCategory={selectedCategory}
              setCategory={setCategory}
              selectedBudget={selectedBudget}
              setBudget={setBudget}
              budgetOptions={budgetOptions[selectedCategory] || []}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* Filter Content Component */
function FilterContent({
  showFilters,
  toggleShowFilters,
  openFilter,
  toggleFilter,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  selectedSizes,
  toggleSize,
  selectedRating,
  setRating,
  selectedCategory,
  setCategory,
  selectedBudget,
  setBudget,     
budgetOptions,
}) {
  return (
    <>
      <div
        className="flex justify-between items-center cursor-pointer mb-3 sm:mb-4"
        onClick={toggleShowFilters}
      >
        <h2 className="font-semibold text-base sm:text-lg flex items-center gap-2">
          Filters {showFilters ? <FaChevronUp /> : <FaChevronDown />}
        </h2>
      </div>

      {showFilters && (
        <>
          {/* Price Filter */}
          <div className="mb-3 sm:mb-4 border-b pb-3">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleFilter("price")}
            >
              <span className="font-medium flex items-center gap-2 text-sm sm:text-base">
                Price {openFilter.price ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            {openFilter.price && (
              <div className="mt-3">
                <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-1">
                  <span>₹{minPrice}</span>
                  <span>₹{maxPrice}</span>
                </div>
                <div className="relative w-full h-2 bg-gray-200 rounded">
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    value={minPrice}
                    onChange={(e) => setMinPrice(Number(e.target.value))}
                    className="absolute w-full h-2 appearance-none bg-transparent pointer-events-auto"
                  />
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="absolute w-full h-2 appearance-none bg-transparent pointer-events-auto"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="mb-3 sm:mb-4 border-b pb-3">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleFilter("category")}
            >
              <span className="font-medium flex items-center gap-2 text-sm sm:text-base">
                Categories{" "}
                {openFilter.category ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            {openFilter.category && (
              <div className="mt-3 space-y-2 text-sm">
                {["Men", "Women", "Kids"].map((cat) => (
                  <label key={cat} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={selectedCategory === cat}
                      onChange={() => setCategory(cat)}
                      className="cursor-pointer"
                    />
                    {cat}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Budget Collection Filter */}
          <div className="mb-3 sm:mb-4 border-b pb-3">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleFilter("budget")}
            >
              <span className="font-medium flex items-center gap-2 text-sm sm:text-base">
                Budget Collection{" "}
                {openFilter.budget ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            {openFilter.budget && (
              <div className="mt-3 space-y-2 text-sm">
                {(budgetOptions.length > 0
                  ? budgetOptions
                  : ["Under 299", "Under 599", "Under 799"]
                ).map((budget) => (
                  <label key={budget} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="budget"
                      value={budget}
                      checked={selectedBudget === budget}
                      onChange={() => setBudget(budget)}
                      className="cursor-pointer"
                    />
                    {budget}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Size Filter */}
          <div className="mb-3 sm:mb-4 border-b pb-3">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleFilter("size")}
            >
              <span className="font-medium flex items-center gap-2 text-sm sm:text-base">
                Size {openFilter.size ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            {openFilter.size && (
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                  <label key={size} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      value={size}
                      checked={selectedSizes.includes(size)}
                      onChange={() => toggleSize(size)}
                      className="cursor-pointer"
                    />
                    {size}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Ratings Filter */}
          <div className="mb-3 sm:mb-4">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleFilter("ratings")}
            >
              <span className="font-medium flex items-center gap-2 text-sm sm:text-base">
                Ratings{" "}
                {openFilter.ratings ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>
            {openFilter.ratings && (
              <div className="mt-3 space-y-2 text-sm">
                {[4, 3, 2, 1].map((rating) => (
                  <label key={rating} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="rating"
                      value={rating}
                      checked={selectedRating === rating}
                      onChange={() => setRating(rating)}
                      className="cursor-pointer"
                    />
                    {rating} ★ & above
                  </label>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
