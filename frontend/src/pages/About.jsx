// About.jsx
import React from "react";
import { FaArrowLeft, FaBoxOpen, FaLock, FaTruck, FaUndo } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function About() {
  const Navigate = useNavigate()
  return (
    <div className="w-full bg-[#FAF9F6]">
      {/* Heading */}
      <div className="text-center ml-5 py-10">
         <button
                onClick={() => Navigate(-1)}
                className="flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-6 md:mb-10 font-medium"
              >
                <FaArrowLeft className="text-sm" />
                Back
              </button>
        <h2 className="text-3xl font-semibold">About Our Company</h2>
      </div>

      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pb-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Image Placeholder */}
        <div className="w-full h-[450px] bg-gray-200 rounded-lg overflow-hidden">
          {/* Replace with your own image */}
          <img
            src="./public/About.jpg"
            alt="About Us"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div>
          <p className="text-black mb-4">
            Porta eget eu felis, lorem. malesuada Ut libero, id sapien hendrerit
            est. vitae sit urna. dui nulla, eu ac elit Sed ipsum faucibus in
            dignissim, lacus elit.
          </p>
          <p className="text-black mb-4">
            Non ultrices dui gravida eget quam diam non, Nunc Nunc faucibus
            Quisque nulla, non lacus, laoreet libero, tempor faucibus massa at,
            id nisl. placerat amet, ac.
          </p>
          <p className="text-black mb-4">
            Non maximus convallis. placerat tincidunt quis consectetur Nullam
            convallis. ex tincidunt efficitur. elit scelerisque ac laoreet
            tortor. Id Donec convallis.
          </p>
          <p className="text-black mb-4">
            Donec non. libero, tincidunt Nullam scelerisque Quisque elit
            dignissim, lorem. urna. eget in quam ex urna maximus risus sed eget
            lacus, ac elit Vestibulum Ut
          </p>
          <p className="text-black mb-4">
            Donec non. libero, tincidunt Nullam scelerisque Quisque elit
            dignissim, lorem. urna. eget in quam ex urna maximus risus sed eget
            lacus, ac elit Vestibulum Ut
          </p>
        </div>
      </div>

      {/* Middle Section */}
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
        <h3 className="text-xl font-medium mb-4">
          Shop Affordable Premium Clothing Online
        </h3>
        <p className="text-gray-600">
          We're well-known for our leggings and sets in addition to our for our
          leggings and sets under $10. Take a look at our affordable women's
          online clothing and you'll find something to fit every need and
          budget. People will wonder how you're keeping up with the current
          styles. You'll marvel at our amazing deals and score clothing that's
          right in line with the latest trends.
        </p>
      </div>

    </div>
  );
}
