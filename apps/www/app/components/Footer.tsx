import React from "react";
const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#d34258] via-[#9f279d] to-[#700fd9] text-white px-4 py-12 mt-12">
      <div className="max-w-7xl  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-15">
        
        {/* Social/Brand */}
        <div>
          <h2 className="text-lg font-bold mb-3">TRIP IDEAS</h2>
          <p className="text-sm text-gray-200 leading-relaxed">
            Create a layout that fits the screen of iOS users’ primary content
            without zooming or scrolling horizontally.
          </p>
        </div>

        {/* Home */}
        <div>
          <h2 className="text-lg font-bold mb-3">HOME</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">Collections</li>
            <li className="hover:underline cursor-pointer">New item</li>
            <li className="hover:underline cursor-pointer">Latest</li>
            <li className="hover:underline cursor-pointer">Services</li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h2 className="text-lg font-bold mb-3">ABOUT US</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">Contact Form</li>
            <li className="hover:underline cursor-pointer">Email Us</li>
            <li className="hover:underline cursor-pointer">Number</li>
            <li className="hover:underline cursor-pointer">Customer Feedback</li>
          </ul>
        </div>

        {/* Product */}
        <div>
          <h2 className="text-lg font-bold mb-3">PRODUCT</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">New Arrival</li>
            <li className="hover:underline cursor-pointer">Oldest</li>
            <li className="hover:underline cursor-pointer">Premium</li>
            <li className="hover:underline cursor-pointer">Others</li>
          </ul>
        </div>

        {/* Privacy */}
        <div>
          <h2 className="text-lg font-bold mb-3">PRIVACY & TERMS</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">Community</li>
            <li className="hover:underline cursor-pointer">Guidelines</li>
            <li className="hover:underline cursor-pointer">Terms</li>
            <li className="hover:underline cursor-pointer">Privacy</li>
          </ul>
        </div>

        {/* Location */}
        <div>
          <h2 className="text-lg font-bold mb-3">LOCATION</h2>
          <ul className="space-y-2 text-sm">
            <li>California, USA</li>
            <li>DC Road, Street #634</li>
          </ul>
        </div>
      </div>

      {/* Bottom section */}
      <div className="mt-10 border-t border-white/30 pt-6 text-center text-sm text-gray-200">
        &copy; {new Date().getFullYear()} Trip Ideas. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
