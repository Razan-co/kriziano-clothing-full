import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function DeliveryInfo() {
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
          Delivery Information
        </h1>

        {/* Content */}
        <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base text-justify">
          <p>
          At [Your Brand Name], we believe delivery is not just about handing over a package — it is about creating a smooth, reliable, and satisfying customer journey from checkout to doorstep. Once your order is confirmed, our dedicated fulfillment team inspects, carefully packages, and dispatches your items through one of our trusted logistics partners.
          </p>

          <p>
      Our standard delivery timeline generally ranges between [X–Y business days] depending on the delivery location. Metro and urban cities usually receive faster deliveries, while remote and rural areas may take additional time. Express or priority shipping options may be offered during checkout for faster service at an additional fee.
          </p>

          <p>
       Once your order is dispatched, you will receive a shipment confirmation email/SMS along with a tracking ID, enabling you to monitor the live status of your package. We recommend checking this tracking information regularly for updates. In case of delays caused by factors beyond our control (such as adverse weather, courier strikes, public holidays, or regional restrictions), our customer support team will remain available to update you and ensure your order is delivered at the earliest possible time.
          </p>

          <p>
   If your package arrives damaged or appears tampered with, we request that you do not accept the delivery and immediately notify our customer care team. We will arrange for a replacement or refund after investigating the issue.
          </p>

          <p>
  We strive to be completely transparent, which is why any applicable shipping charges or free delivery thresholds will always be displayed clearly at checkout before you confirm your order. At [Your Brand Name], we are committed to delivering not just products but also reliability, speed, and peace of mind.
          </p>

        </div>
      </div>
    </div>
  );
}
