import React from 'react'
import { BsBoxSeam } from "react-icons/bs";
import { RiSecurePaymentLine } from "react-icons/ri"; // For Secure Payment
import { MdLocalShipping } from "react-icons/md"; // For Express Pickup
import { FaHeadset } from "react-icons/fa";  

const FourCards = () => {
  return (
    <>
   {/* Feature Icons */}
      <div className="bg-gray-200 mt-20 mb-16 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center px-6">
          {/* Card 1 */}
          <div>
            <div className="flex justify-center mb-2">
              <BsBoxSeam className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <p className="text-sm md:text-base font-medium text-gray-800">
              Easy Exchange & Return
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <div className="flex justify-center mb-2">
              <RiSecurePaymentLine className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <p className="text-sm md:text-base font-medium text-gray-800">
              Secure Payment
            </p>
            <p className="text-sm text-gray-500">100% protection</p>
          </div>

          {/* Card 3 */}
          <div>
            <div className="flex justify-center mb-2">
              <MdLocalShipping className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <p className="text-sm md:text-base font-medium text-gray-800">
              Express Pickup
            </p>
            <p className="text-sm text-gray-500">Near you</p>
          </div>

          {/* Card 4 */}
          <div>
            <div className="flex justify-center mb-2">
              <FaHeadset className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <p className="text-sm md:text-base font-medium text-gray-800">
              24/7 Support
            </p>
             <p className="text-sm text-gray-500">Always available</p>
          </div>
        </div>
      </div>
      </>
  )
}

export default FourCards
