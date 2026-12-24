import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="w-full bg-[#fff1f1] mt-14 sm:mt-20 overflow-hidden">

      {/* ───────────── MOVING TEXT STRIP ───────────── */}
      <div className="w-full bg-[#b64400] text-white py-2 overflow-hidden">
        <div className="whitespace-nowrap flex animate-marquee">
          <span className="mx-8 tracking-widest text-xs sm:text-sm font-medium">
            Moni Soni Royal Collection — Since 2013
          </span>
          <span className="mx-8 tracking-widest text-xs sm:text-sm font-medium">
            Moni Soni Royal Collection — Since 2013
          </span>
          <span className="mx-8 tracking-widest text-xs sm:text-sm font-medium">
            Moni Soni Royal Collection — Since 2013
          </span>
          <span className="mx-8 tracking-widest text-xs sm:text-sm font-medium">
            Moni Soni Royal Collection — Since 2013
          </span>
        </div>
      </div>

      {/* ───────────── TOP FOOTER (COMPACT) ───────────── */}
      <div className="w-full px-4 sm:px-8 md:px-14 py-7 sm:py-10 bg-[#fbdfd2]">
        <div
          className="
            max-w-[1400px] mx-auto
            grid grid-cols-3 md:grid-cols-4
            gap-x-3 gap-y-6 md:gap-10
            text-xs sm:text-sm
          "
        >

          {/* SHOP */}
          <div className="text-left">
            <h3 className="mb-2.5 sm:mb-4 font-semibold tracking-wide text-[#b64400] text-[11px] sm:text-sm">
              SHOP
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-gray-700">
              <li><Link to="/collection" className="hover:underline">Trending Now</Link></li>
              <li><Link to="/collection" className="hover:underline">All Products</Link></li>
              <li><Link to="/collection" className="hover:underline">Under ₹1500</Link></li>
              <li><Link to="/gallery" className="hover:underline">Gallery</Link></li>
            </ul>
          </div>

          {/* INFORMATION */}
          <div className="text-left">
            <h3 className="mb-2.5 sm:mb-4 font-semibold tracking-wide text-[#b64400] text-[11px] sm:text-sm">
              INFO
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-gray-700">
              <li><Link to="/about" className="hover:underline">Shipping</Link></li>
              <li><Link to="/about" className="hover:underline">Privacy</Link></li>
              <li><Link to="/about" className="hover:underline">Refund</Link></li>
              <li><Link to="/about" className="hover:underline">Terms</Link></li>
            </ul>
          </div>

          {/* CUSTOMER SERVICE */}
          <div className="text-left">
            <h3 className="mb-2.5 sm:mb-4 font-semibold tracking-wide text-[#b64400] text-[11px] sm:text-sm">
              SUPPORT
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-gray-700">
              <li><Link to="/orders" className="hover:underline">Track Order</Link></li>
              <li><Link to="/about" className="hover:underline">Our Store</Link></li>
              <li><Link to="/about" className="hover:underline">FAQ</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
            </ul>
          </div>

          {/* VISIT STORE */}
          <div className="col-span-3 md:col-span-1 border-t border-[#f2c6b8] pt-4 md:border-t-0 md:pt-0 text-center md:text-left">
            <h3 className="mb-2 sm:mb-4 font-semibold tracking-wide text-[#b64400] text-[11px] sm:text-sm">
              VISIT OUR STORE
            </h3>
            <div className="space-y-1 text-gray-700 leading-5">
              <p>
                Moni Soni Royal Collection, Auchandi road opp. post office wali Gali, Bawana, Delhi (110039)
              </p>
              <p className="font-medium text-[#6b1025]">support@sonimonicoll.com</p>
            </div>
          </div>

        </div>
      </div>

      {/* ───────────── COPYRIGHT BAR ───────────── */}
      <div className="border-t border-[#f2c6b8] bg-[#fbdfd2] py-3">
        <div className="
          max-w-[1400px] mx-auto
          px-4 sm:px-6
          flex flex-col md:flex-row
          items-center justify-between
          gap-1.5 sm:gap-4
          text-[11px] sm:text-xs text-gray-700 text-center
        ">
          <p>© 2026 Moni Soni Royal Collection. All Rights Reserved.</p>
          <p>Designed with ❤️ by Mohit Mudgil</p>
          <div className="flex items-center gap-3">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>GPay</span>
          </div>
        </div>
      </div>

      {/* ───────────── FOOTER IMAGE ───────────── */}
      <div className="w-full">
        <img
          src={assets.footer_bg}
          alt="footer decoration"
          className="w-full h-[120px] sm:h-[180px] md:h-[220px] object-cover"
        />
      </div>

    </footer>
  )
}

export default Footer
