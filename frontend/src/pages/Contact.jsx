import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim())
      newErrors.lastName = "Last name is required";

    if (!formData.mobile.trim()) newErrors.mobile = "Mobile number is required";
    else if (!/^[0-9]{10}$/.test(formData.mobile))
      newErrors.mobile = "Enter valid 10-digit mobile number";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.message.trim()) newErrors.message = "Message is required";

    return newErrors;
  };

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      emailjs
        .send(
          "service_u7fcn7v", // replace with your EmailJS service ID
          "template_b1jiwpn", // replace with your EmailJS template ID
          formData,
          "cjZXEF46Wd_FUz630" // replace with your EmailJS public key
        )
        .then(() => {
          setSuccessMsg("✅ Message sent successfully!");
          setFormData({
            firstName: "",
            lastName: "",
            mobile: "",
            email: "",
            message: "",
          });
          setErrors({});
        })
        .catch((error) => {
          setSuccessMsg("❌ Failed to send message. Try again later.");
          console.error(error);
        });
    }
  };

  return (
    <section className="bg-[#FAF9F6] py-16 px-6 md:px-20">
      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-serif font-semibold text-center mb-12 text-gray-800">
        Contact Us
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Left Info */}
        <div className="bg-gray-800 text-white p-8 rounded-xl shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <p className="text-sm text-gray-300 mb-6">
              For Customer Service and Quality Assurance purposes, email
              conversations are retained. If you do not consent, please do not
              proceed with submitting the email form.
            </p>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">📞 +012 3456 789</li>
              <li className="flex items-center gap-3">✉️ demo@gmail.com</li>
              <li className="flex items-center gap-3">
                📍 132 Dartmouth Street Boston, MA 02156
              </li>
            </ul>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8">
            <a href="#" className="hover:text-pink-400">🐦</a>
            <a href="#" className="hover:text-pink-400">📸</a>
            <a href="#" className="hover:text-pink-400">💬</a>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First + Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 focus:border-gray-700 outline-none py-2"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm">{errors.firstName}</p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 focus:border-gray-700 outline-none py-2"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Mobile */}
            <div>
              <input
                type="tel"
                name="mobile"
                placeholder="Phone Number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:border-gray-700 outline-none py-2"
              />
              {errors.mobile && (
                <p className="text-red-500 text-sm">{errors.mobile}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:border-gray-700 outline-none py-2"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                rows="4"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:border-gray-700 outline-none py-2 resize-none"
              />
              {errors.message && (
                <p className="text-red-500 text-sm">{errors.message}</p>
              )}
            </div>

            {/* Success Message */}
            {successMsg && (
              <p className="text-center text-green-600 font-medium">
                {successMsg}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              className="w-full px-6 py-2 border border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white transition rounded-md"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="max-w-4xl mx-auto mt-20 text-center">
        <h3 className="text-xl md:text-2xl font-serif font-semibold text-gray-800 mb-6">
          Shop Affordable Premium Clothing Online
        </h3>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          We're well-known for our leggings and sets in addition to our for our
          leggings and sets under $10. Take a look at our affordable women's
          online clothing and you'll find something to fit every need and
          budget. People will wonder how you're keeping up with the current
          styles. You'll marvel at our amazing deals and score clothing that's
          right in line with the latest trends.
        </p>
      </div>
    </section>
  );
}
