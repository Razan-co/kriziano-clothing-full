import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>

        {/* Content */}
        <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base text-justify">
          <p>
            These Terms and Conditions govern your use of our website, services,
            and the purchase of products from [Your Brand Name]. By accessing or
            using our platform, you agree to comply with all of the terms
            outlined here. If you do not accept these terms, you are advised not
            to use our website or place any orders. We reserve the right to
            update, change, or replace any part of these Terms at our sole
            discretion, and continued use of the website after such changes
            constitutes acceptance of the modified Terms.
          </p>

          <p>
            When you create an account or place an order, you agree to provide
            accurate, complete, and current information. You are responsible for
            maintaining the confidentiality of your login details and for all
            activities under your account. We are not liable for unauthorized
            use of your account, and you must notify us immediately if you
            suspect any breach of security. All information shared with us is
            governed by our Privacy Policy, which ensures the protection of your
            personal data.
          </p>

          <p>
            We make every effort to ensure that product descriptions, images,
            prices, and availability are accurate. However, errors may
            occasionally occur. In such cases, we reserve the right to correct
            any errors or cancel orders that were placed under incorrect
            information, even if the order has been confirmed or payment
            processed. If payment has already been made, a full refund will be
            issued. Prices displayed on our website are inclusive of applicable
            taxes unless otherwise specified. Additional delivery charges, if
            any, are shown at checkout before you confirm your order.
          </p>

          <p>
            Placing an order on our website constitutes an offer to purchase,
            which we may accept or reject at our discretion. We reserve the
            right to refuse or cancel any order due to reasons such as product
            unavailability, inaccuracies in product information, issues with
            payment authorization, or suspicion of fraudulent activity. In the
            case of cancellation, you will be notified promptly and refunded in
            full where applicable. Ownership of products transfers to you only
            upon full payment and successful delivery.
          </p>

          <p>
            Payments must be made through the accepted methods listed at
            checkout, which may include credit or debit cards, digital wallets,
            UPI, net banking, or Cash on Delivery where available. By completing
            a payment, you confirm that you are authorized to use the chosen
            payment method.
          </p>

          <p>
            We work with trusted courier partners to deliver your products
            safely and within the estimated timelines provided at checkout.
            While we strive to ensure timely delivery, external factors such as
            weather conditions, courier delays, strikes, or government
            restrictions may sometimes cause delays, for which we are not
            liable.
          </p>

          <p>
            We offer returns, refunds, and exchanges in accordance with our
            policies. Products must be returned in unused condition, with tags
            and original packaging intact. Certain items such as intimate wear,
            personal accessories, or discounted clearance products may not be
            eligible for return. Refunds are processed through the original
            payment method within the specified time frame after inspection and
            approval of returned goods.
          </p>

          <p>
            All content on our website, including text, images, designs, logos,
            products, and digital assets, is the intellectual property of [Your
            Brand Name] and is protected by applicable copyright and trademark
            laws. Unauthorized use of our intellectual property may result in
            legal action.
          </p>

          <p>
            By using our website, you agree not to engage in any unlawful
            activity that may harm, disrupt, or misuse our services. Any such
            activity will result in termination of your access and may lead to
            legal proceedings.
          </p>

          <p>
            These Terms and Conditions are governed by the laws of [your
            country/state]. Any disputes arising in connection with these Terms
            shall be subject to the jurisdiction of the courts located in [your
            location].
          </p>
        </div>
      </div>
    </div>
  );
}
