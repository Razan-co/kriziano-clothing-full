import React, { useState } from "react";
import MyOrder from "./MyOrder";
import { useAuthStore } from "../store/useAuthStore";

export default function Profile() {
  const [currentSection, setCurrentSection] = useState("account");
  const [name, setName] = useState("Enter Your Name");
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(name);
  const [profileImage, setProfileImage] = useState(null);

  const { mobile } = useAuthStore();
  const { logoutUser, loading } = useAuthStore();

  const handleLogout = async () => {
    await logoutUser();
    // optional: redirect to home or login page
    window.location.href = "/";
  };
  // Profile image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage(URL.createObjectURL(file));
  };

  // Save name
  const handleSave = () => {
    setName(tempName.trim() ? tempName : name);
    setIsEditing(false);
  };

  return (
    <div className="bg-[#f9f9f3] min-h-screen flex flex-col items-center py-8">
      <h1 className="text-3xl font-semibold mb-8">Profile</h1>

      <div className="flex flex-col md:flex-row w-full max-w-6xl px-6">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 md:border-r border-gray-300 md:pr-6 mb-6 md:mb-0">
          <ul className="flex md:flex-col justify-around md:space-y-6 text-lg">
            <li
              onClick={() => setCurrentSection("account")}
              className={`cursor-pointer ${
                currentSection === "account"
                  ? "text-black font-medium underline"
                  : "text-gray-700 hover:underline"
              }`}
            >
              Account
            </li>
            <li
              onClick={() => setCurrentSection("orders")}
              className={`cursor-pointer ${
                currentSection === "orders"
                  ? "text-black font-medium underline"
                  : "text-gray-700 hover:underline"
              }`}
            >
              My Orders
            </li>
          </ul>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="mt-6 md:mt-10 w-full md:w-auto px-6 py-2 bg-gray-800 text-white font-semibold rounded hover:bg-black disabled:opacity-50"
          >
            {loading ? "Logging out..." : "Logout"}
          </button>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-3/4 md:pl-6">
          {currentSection === "orders" && <MyOrder />}

          {currentSection === "account" && (
            <div className="space-y-6 text-gray-700 max-w-md mx-auto p-4">
              {/* Profile Image */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-24 h-24 rounded-full overflow-hidden border">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
                      No Image
                    </div>
                  )}
                </div>
                <label className="cursor-pointer px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              </div>

              {/* Editable Name */}
              <div>
                <p className="font-medium">Name</p>
                {isEditing ? (
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="border rounded-lg px-2 py-1 flex-1"
                      placeholder="Enter Your Name"
                    />
                    <button
                      onClick={handleSave}
                      className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-3 py-1 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between mt-1">
                    <p>{name}</p>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-blue-500 hover:underline text-sm"
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>

              {/* Phone */}
              <div>
                <p className="font-medium">Phone</p>
                <p>{mobile ? `+91 ${mobile}` : "Not Provided"}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
