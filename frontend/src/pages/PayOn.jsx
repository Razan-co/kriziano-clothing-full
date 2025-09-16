import React from "react";

export default function PayOn() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-20 md:px-16 lg:px-32">
      <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Pay On Delivery Notice
        </h1>

        {/* Content */}
        <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base text-justify">
          <p>
          At [Your Brand Name], we value your trust, and we understand that some customers prefer the option of paying for their purchase only once it has safely reached their hands. To support this, we offer a Cash on Delivery (COD) service on eligible orders and in select serviceable pin codes. This payment option allows you to pay in cash at the time of delivery, giving you additional assurance and flexibility.
          </p>

          <p>
         

When selecting COD at checkout, please ensure that someone is available at the delivery address during the estimated delivery window. To make the transaction smoother, we request that you prepare the exact order amount in cash, as delivery personnel may not always carry change. COD orders are carefully verified by our system and customer service team before dispatch to prevent misuse and fraudulent orders.
          </p>

          <p>
           Please note that in situations where COD orders are repeatedly cancelled, refused at the doorstep, or returned without valid reasons, we may restrict the availability of this option for that customer account in the future. COD is provided as a convenience service, and we encourage customers to use it responsibly.
We also want to inform customers that COD is subject to delivery partner policies, regional availability, and order value limits. Large-value orders, custom items, or bulk purchases may not qualify for this payment mode. In such cases, alternative secure online payment options will be provided.
          </p>

          <p>
          
Our ultimate goal is to ensure seamless, transparent, and trustworthy transactions, and Pay on Delivery is one way of ensuring that your shopping experience with [Your Brand Name] remains secure and satisfying.
          </p>

        </div>
      </div>
    </div>
  );
}
