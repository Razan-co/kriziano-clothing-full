import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ReturnAndRefund() {
  const Navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-20 md:px-16 lg:px-32">
          <button
          onClick={() => Navigate(-1)}
          className="flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-6 md:mb-10  font-medium"
        >
          <FaArrowLeft className="text-sm" />
          Back
        </button>
      <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Return & Refund Policy
        </h1>

        {/* Content */}
        <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base text-justify">
          <p>
          Your satisfaction is our top priority at [Your Brand Name]. While we take utmost care in ensuring that every product shipped meets our quality standards, we recognize that sometimes a product may not fully meet your expectations. For this reason, we have designed a hassle-free Refund and Return Policy.
          </p>

          <p>
          If you wish to return or exchange an item, you may raise a request within [X days] of delivery. To be eligible, products must be unused, unwashed, undamaged, and returned in their original packaging with all tags intact. Once we receive the returned product at our warehouse, it undergoes a quality inspection. After approval, a refund will be initiated to your original payment method within [X working days]. Alternatively, you may choose to receive store credit or exchange the item for another product.
          </p>

          <p>
           Please note: for reasons of hygiene and safety, certain products such as innerwear, lingerie, swimwear, or accessories may not qualify for returns. Additionally, items purchased during final sale or clearance events may not be eligible for refund or exchange unless defective or damaged.
          </p>

          <p>
      
If you receive a product that is defective, damaged, or incorrect, please contact our support team immediately. In such cases, we will arrange a free reverse pickup and provide a replacement or full refund, depending on your preference.
          </p>

          <p>
          Our return and refund process is designed to be fair, transparent, and customer-first. With this policy, you can shop confidently, knowing that if something goes wrong, we are here to make it right.
          </p>

        </div>
      </div>
    </div>
  );
}
