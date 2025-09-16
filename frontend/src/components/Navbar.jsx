import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white relative w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between md:px-0 px-4 py-4">
        {/* Logo */}
        <Link to="/" className="text-lg md:text-2xl font-bold">
          KRIZIANO
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-sm">
          <li>
            <Link to="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link to="/type/women" className="hover:underline">
              Women
            </Link>
          </li>
          <li>
            <Link to="/type/men" className="hover:underline">
              Men
            </Link>
          </li>
          <li>
            <Link to="/type/kids" className="hover:underline">
              Kids
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:underline">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:underline">
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Search + Icons (Desktop Only) */}
        <div className="hidden md:flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent border-b border-gray-400 focus:outline-none text-sm"
          />
          <Link to={"/profile"}>
            <FaUser />
          </Link>
          <Link to={"/favorite"}>
            <FaHeart />
          </Link>
          <Link to={"/cart"}>
            <FaShoppingCart />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <RxCross2 /> : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown (Below Navbar) */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black text-white md:hidden z-40 shadow-lg">
          {/* Search Bar for Mobile */}
          <div className="px-4 py-3 flex items-center justify-center gap-2">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none text-sm"
            />
            <button>
              <FaUser className="text-sm" />
            </button>
            <button>
              <FaHeart className="text-sm" />
            </button>
            <button>
              <FaShoppingCart className="text-sm" />
            </button>
          </div>

          {/* Menu Links */}
          <ul className="flex flex-col items-center px-4 pb-4 space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:underline" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/type/women" className="hover:underline" onClick={() => setMenuOpen(false)}>
                Women
              </Link>
            </li>
            <li>
              <Link to="/type/men" className="hover:underline" onClick={() => setMenuOpen(false)}>
                Men
              </Link>
            </li>
            <li>
              <Link to="/type/kids" className="hover:underline" onClick={() => setMenuOpen(false)}>
                Kids
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline" onClick={() => setMenuOpen(false)}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline" onClick={() => setMenuOpen(false)}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

// import React, { useState } from 'react'
// import { RxCross2 } from "react-icons/rx";
// import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";

// const Navbar = () => {

//      const [menuOpen, setMenuOpen] = useState(false);

//   return (
//    <nav className="bg-black text-white fixed top-0 left-0 w-full z-50">
//         <div className="max-w-7xl mx-auto flex items-center justify-between md:px-0 px-4 py-4">
//           {/* Logo */}
//           <div className="text-lg md:text-2xl font-bold">KRIZIANO</div>

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex space-x-6 text-sm">
//             <li className="hover:underline cursor-pointer">Home</li>
//             <li className="hover:underline cursor-pointer">Women</li>
//             <li className="hover:underline cursor-pointer">Men</li>
//             <li className="hover:underline cursor-pointer">Kids</li>
//             <li className="hover:underline cursor-pointer">About Us</li>
//             <li className="hover:underline cursor-pointer">Contact Us</li>
//           </ul>

//           {/* Search + Icons (Desktop Only) */}
//           <div className="hidden md:flex items-center space-x-4">
//             <input
//               type="text"
//               placeholder="Search"
//               className="bg-transparent border-b border-gray-400 focus:outline-none text-sm"
//             />
//              <button><FaUser /></button>
//           <button><FaHeart /></button>
//           <button><FaShoppingCart /></button>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <button
//             className="md:hidden text-2xl focus:outline-none"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? <RxCross2 /> : "☰"}
//           </button>
//         </div>

//         {/* Mobile Menu Dropdown (Below Navbar) */}
//         {menuOpen && (
//           <div className="absolute top-full left-0 w-full bg-black text-white md:hidden z-40 shadow-lg">
//             {/* Search Bar for Mobile */}
//             <div className="px-4 py-3 flex items-center justify-center gap-2">
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-full bg-transparent border-b border-gray-400 focus:outline-none text-sm"
//               />
//                 <button><FaUser className='text-sm' /></button>
//                 <button><FaHeart className='text-sm'/></button>
//                 <button><FaShoppingCart className='text-sm'/></button>
//             </div>

//             {/* Menu Links */}
//             <ul className="flex flex-col items-center px-4 pb-4 space-y-3 text-sm ">
//               <li className="hover:underline cursor-pointer">Home</li>
//               <li className="hover:underline cursor-pointer">Women</li>
//               <li className="hover:underline cursor-pointer">Men</li>
//               <li className="hover:underline cursor-pointer">Kids</li>
//               <li className="hover:underline cursor-pointer">About Us</li>
//               <li className="hover:underline cursor-pointer">Contact Us</li>
//             </ul>
//           </div>
//         )}
//       </nav>
//   )
// }

// export default Navbar
