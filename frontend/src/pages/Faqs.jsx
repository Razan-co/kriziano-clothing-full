import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Faqs() {
      const Navigate = useNavigate();
  const faqs = [
    {
      question: "1. How can I place an order on your website?",
      answer:
        "Placing an order is simple. Browse through our collection, select the item you like, choose the correct size, and click on 'Add to Cart.' Once you’re ready, proceed to checkout, fill in your delivery details, select your payment method, and confirm the order. You’ll receive an email or SMS confirmation with your order details.",
    },
    {
      question: "2. Do I need to create an account to shop?",
      answer:
        "No, you can shop as a guest. However, we recommend creating an account for a faster checkout process, order tracking, managing returns, and receiving exclusive offers.",
    },
    {
      question: "3. What payment methods do you accept?",
      answer:
        "We accept all major credit cards, debit cards, net banking, UPI, wallets, and Cash on Delivery (COD) in selected locations. For COD, please ensure the exact amount is ready at the time of delivery.",
    },
    {
      question: "4. Is Cash on Delivery available for all orders?",
      answer:
        "Cash on Delivery is available in most serviceable pin codes. However, for high-value orders or certain regions, COD may not be available. If COD is not available at your location, you will be notified during checkout.",
    },
    {
      question: "5. How long will it take for my order to be delivered?",
      answer:
        "Delivery timelines vary depending on your location. Orders are usually delivered within 4–7 business days in metro cities and 7–10 business days in other areas. Unexpected delays may occur due to weather, logistics, or government restrictions.",
    },
    {
      question: "6. Can I track my order?",
      answer:
        "Yes, once your order is shipped, you will receive a tracking link via email or SMS. You can use this link to track the real-time status of your package until it reaches your doorstep.",
    },
    {
      question: "7. What is your return and refund policy?",
      answer:
        "We offer easy returns within [X] days of delivery, provided the product is unused, unwashed, and has all tags intact. Once we receive and inspect the returned item, your refund will be processed to the original payment method. Some products like innerwear, personal accessories, or clearance items may not be eligible for returns due to hygiene or policy reasons.",
    },
    {
      question: "8. Do I have to pay for return shipping?",
      answer:
        "In most cases, we provide free return pick-up. However, in some areas where return pick-up is not available, customers may need to self-ship the product, and shipping charges may not be reimbursed.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 md:px-16 lg:px-32">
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
          FAQs
        </h1>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-xl p-4 md:p-6 hover:shadow-md transition"
            >
              <h2 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">
                {faq.question}
              </h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
