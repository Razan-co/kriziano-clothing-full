import { BsBoxSeam } from "react-icons/bs";
import Footer from "./Footer";
import { Link } from "react-router-dom";

export default function FirstOrderOffer() {

  return (
    <section className="bg-[#FAF9F6] py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Side: Text */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Get 50% off on your First Order
          </h2>
          <p className="text-gray-600 mt-4">
            Utsa by Westside Dark Blue. Embellished A-Line Cotton. Embellished A-Line Cotton. Embellished A-Line Cotton.
          </p>
          <Link to={"/product"} className=" inline-flex items-center mt-6 px-6 py-2 border border-gray-800 gap-2 mx-auto md:mx-0 hover:bg-gray-800 hover:text-white transition duration-300 ease-in-out">
            Shop Now
            <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Right Side: Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/firstoffer.png"
            alt="First Order Offer"
            className="w-full max-w-md object-cover"
          />
        </div>
      </div>

    
    </section>
  );
}
