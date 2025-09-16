import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CustomerCare() {
  const Navigate = useNavigate()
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
          Customer Care
        </h1>

        {/* Content */}
        <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base text-justify">
          <p>
        At Kriziano Clothing, we believe that great customer care is the foundation of a truly satisfying shopping experience. From the moment you explore our collections until the time your order reaches your doorstep, our goal is to make every step smooth, simple, and worry-free. We understand that online shopping can sometimes raise questions, and that is why we are here to provide guidance, reassurance, and timely solutions whenever you need them.
          </p>

          <p>
         Every customer is important to us, and we treat every query with care, attention, and respect. Whether you need assistance with sizing, fabric details, placing an order, making a payment, tracking a shipment, or understanding our return and refund process, our team is ready to help with clarity and patience. We believe in honest communication and transparent processes, so you never feel confused or uncertain while shopping with us.
          </p>

          <p>
Reaching us is always easy. You can connect with our team through email at [demo@gmail.com], call us during business hours at [+1 012 3456 789] for direct support, or use the live chat option on our website for quick help. For those who prefer instant answers, our FAQ section is available anytime, providing solutions to common concerns without any delay. No matter how you choose to reach us, we make sure that help is always just a step away.
          </p>

          <p>

We also believe that customer care does not end once your order is delivered. If there is ever an issue or if you simply want to share feedback, our team is here to listen and act. We see customer care not just as problem solving, but as building long-term trust and meaningful relationships with every shopper. Your happiness is our highest priority, and we are committed to going the extra mile to ensure that you always feel supported, valued, and confident when choosing us.
          </p>

          <p>
       
At Kriziano Clothing, we want every shopping experience to feel effortless and enjoyable, backed by the assurance that someone is always here for you. With us, you are never just a customer – you are a part of our journey, and your satisfaction is at the heart of everything we do.
          </p>

        </div>
      </div>
    </div>
  );
}
