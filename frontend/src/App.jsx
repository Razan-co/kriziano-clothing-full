import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Homepage from "./pages/Homepage";
import TypePage from "./pages/TypePage";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginSignup from "./components/LoginSignup";
import OTP from "./components/OTP";
import { Toaster } from "react-hot-toast";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DeliveryInfo from "./pages/DeliveryInfo";
import CustomerCare from "./pages/CustomerCare";
import PayOn from "./pages/PayOn";
import ReturnAndRefund from "./pages/ReturnAndRefund";
import ScrollToTop from "./components/ScrollToTop";
import Faqs from "./pages/Faqs";
////////
import ProductPage from "./pages/ProductPage";
import ProductDetail from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Favorite from "./pages/Favorite";
import Reviews from "./pages/Reviews";
import MyOrder from "./pages/MyOrder";
import AddReview from "./pages/AddReview";
import Profile from "./pages/Profile";
import About from "./pages/About";
import OrdersDashboard from "./pages/OrdersDashboard";
import ProductsDashboard from "./pages/ProductsDashboard";
import AddProductFormDashboard from "./pages/AddProductFormDashboard";

const App = () => {
  const location = useLocation();

  // Pages where Navbar and Footer should NOT be shown
  const hideLayout = ["/login", "/otp", "/terms", "/privacy"].includes(location.pathname);

  return (
    <>
      <ScrollToTop />
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/type/:category" element={<TypePage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/delivery" element={<DeliveryInfo />} />
        <Route path="/customer" element={<CustomerCare />} />
        <Route path="/payon" element={<PayOn />} />
        <Route path="/Return" element={<ReturnAndRefund />} />
        <Route path="/faq" element={<Faqs />} />
        ///////////
        <Route path="/product/type/:type" element={<ProductPage />} />
        <Route path="/product" element={<ProductPage />} />
        {/* <Route path="/product/:type" element={<ProductPage />} />
      <Route path="/product/:category" element={<ProductPage />} /> */}
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/my-orders" element={<MyOrder />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/add-review" element={<AddReview />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        {/* Admin / Dashboard Pages */}
        <Route path="/ordersdash" element={<OrdersDashboard />} />
        <Route path="/productsdash" element={<ProductsDashboard />} />
        <Route path="/add-productdash" element={<AddProductFormDashboard />} />
        {/* Fallback route */}
        <Route path="*" element={<h1 className="text-center mt-20">Page Not Found</h1>} />

      </Routes>

      {!hideLayout && <Footer />}

      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
};

export default App;

// for auth verification

// import React, { useEffect } from "react";
// import { Route, Routes, useLocation, Navigate } from "react-router-dom";
// import Homepage from "./pages/Homepage";
// import TypePage from "./pages/TypePage";
// import Contact from "./pages/Contact";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import LoginSignup from "./components/LoginSignup";
// import OTP from "./components/OTP";
// import { Toaster } from "react-hot-toast";
// import TermsConditions from "./pages/TermsConditions";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import DeliveryInfo from "./pages/DeliveryInfo";
// import CustomerCare from "./pages/CustomerCare";
// import PayOn from "./pages/PayOn";
// import ReturnAndRefund from "./pages/ReturnAndRefund";
// import ScrollToTop from "./components/ScrollToTop";
// import Faqs from "./pages/Faqs";
// import ProductPage from "./pages/ProductPage";
// import ProductDetail from "./pages/ProductDetails";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import Favorite from "./pages/Favorite";
// import Reviews from "./pages/Reviews";
// import MyOrder from "./pages/MyOrder";
// import AddReview from "./pages/AddReview";
// import Profile from "./pages/Profile";
// import About from "./pages/About";
// import OrdersDashboard from "./pages/OrdersDashboard";
// import ProductsDashboard from "./pages/ProductsDashboard";
// import AddProductFormDashboard from "./pages/AddProductFormDashboard";

// import { useAuthStore } from "./store/useAuthStore";

// const App = () => {
//   const location = useLocation();
//   const { isAuthenticated, checkAuth, loading } = useAuthStore();

//   // Run auth check on mount
//   useEffect(() => {
//     checkAuth();
//   }, [checkAuth]);

//   // Pages where Navbar and Footer should NOT be shown
//   const hideLayout = ["/login", "/otp", "/terms", "/privacy"].includes(location.pathname);

//   if (loading) {
//     return (
//       <div className="h-screen flex justify-center items-center">
//         <p className="text-lg">Checking authentication...</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       <ScrollToTop />
//       {!hideLayout && <Navbar />}

//       <Routes>
//         {/* Only logged in users can see homepage */}
//         <Route path="/" element={isAuthenticated ? <Homepage /> : <Navigate to="/login" />} />

//         {/* Login + OTP should be blocked if already logged in */}
//         <Route path="/login" element={!isAuthenticated ? <LoginSignup /> : <Navigate to="/" />} />
//         <Route path="/otp" element={!isAuthenticated ? <OTP /> : <Navigate to="/" />} />

//         {/* Public pages */}
//         <Route path="/type/:category" element={<TypePage />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/terms" element={<TermsConditions />} />
//         <Route path="/privacy" element={<PrivacyPolicy />} />
//         <Route path="/delivery" element={<DeliveryInfo />} />
//         <Route path="/customer" element={<CustomerCare />} />
//         <Route path="/payon" element={<PayOn />} />
//         <Route path="/Return" element={<ReturnAndRefund />} />
//         <Route path="/faq" element={<Faqs />} />

//         {/* Products */}
//         <Route path="/product/:type" element={<ProductPage />} />
//         <Route path="/product" element={<ProductPage />} />
//         <Route path="/product/:id" element={<ProductDetail />} />

//         {/* Protected user routes */}
//         <Route path="/cart" element={isAuthenticated ? <Cart /> : <Navigate to="/login" />} />
//         <Route path="/checkout" element={isAuthenticated ? <Checkout /> : <Navigate to="/login" />} />
//         <Route path="/favorite" element={isAuthenticated ? <Favorite /> : <Navigate to="/login" />} />
//         <Route path="/my-orders" element={isAuthenticated ? <MyOrder /> : <Navigate to="/login" />} />
//         <Route path="/reviews" element={isAuthenticated ? <Reviews /> : <Navigate to="/login" />} />
//         <Route path="/add-review" element={isAuthenticated ? <AddReview /> : <Navigate to="/login" />} />
//         <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
//         <Route path="/about" element={<About />} />

//         {/* Admin (you can protect later if needed) */}
//         <Route path="/ordersdash" element={<OrdersDashboard />} />
//         <Route path="/productsdash" element={<ProductsDashboard />} />
//         <Route path="/add-productdash" element={<AddProductFormDashboard />} />

//         {/* Fallback */}
//         <Route path="*" element={<h1 className="text-center mt-20">Page Not Found</h1>} />
//       </Routes>

//       {!hideLayout && <Footer />}
//       <Toaster position="top-center" reverseOrder={false} />
//     </>
//   );
// };

// export default App;
