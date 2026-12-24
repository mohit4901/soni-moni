import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import AnnouncementBar from './Announcement'

const Navbar = () => {

  const [visible, setVisible] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
    userData
  } = useContext(ShopContext)

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    setShowProfileModal(false)
  }

  return (
    <div className="w-full relative">

      {/* 🔹 Announcement Bar */}
      <AnnouncementBar />

      {/* 🔹 TOP INFO BAR (Desktop only) */}
      <div className="hidden sm:flex justify-between items-center px-6 lg:px-12 py-1.5 text-[13px] text-gray-600 border-b border-gray-100 bg-white">
        <p className="hover:text-[#b64400] transition">✉ support@sonimonicoll.com</p>
        <div className="flex items-center gap-4">
          <p>📍 Auchandi road, opposite post office wali Gali, Bawana, Delhi</p>
        </div>
      </div>

      {/* 🔹 MAIN NAVBAR */}
      <div className="flex bg-[#fdfdfb] items-center justify-between px-4 sm:px-8 lg:px-12 py-2 sm:py-2.5 font-medium border-b border-gray-100 shadow-sm">

        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={assets.logo_nav}
            className="h-14 sm:h-[72px] w-auto object-contain mix-blend-multiply"
            alt="Moni Soni Royal Collection"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex items-center gap-6 md:gap-8 lg:gap-11 text-[14px] md:text-[15px] lg:text-[16px] font-semibold tracking-wider text-[#b64400]">
          {[
            { to: '/', label: 'HOME' },
            { to: '/collection', label: 'COLLECTIONS' },
            { to: '/about', label: 'ABOUT US' },
            { to: '/gallery', label: 'GALLERY' },
            { to: '/orders', label: 'YOUR ORDERS' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 transition-colors duration-200 hover:text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#b64400] after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-black after:w-full'
                    : 'text-[#b64400] after:w-0 hover:after:w-full'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-5 sm:gap-6">

          {/* Search */}
          <img
            onClick={() => { setShowSearch(true); navigate('/collection') }}
            src={assets.search_icon}
            className="w-5 sm:w-[22px] cursor-pointer hover:scale-110 transition"
            alt="Search"
          />

          {/* Profile */}
          <div className="group relative z-40">
            <img
              onClick={() => token ? setShowProfileModal(true) : navigate('/login')}
              className="w-5 sm:w-[22px] cursor-pointer hover:scale-110 transition"
              src={assets.profile_icon}
              alt="Profile"
            />
            {token && (
              <div className="hidden group-hover:block absolute right-0 pt-2 w-64 shadow-xl z-50">
                <div className="flex flex-col bg-white border rounded-xl overflow-hidden shadow-2xl">
                  {/* Family Member Header */}
                  <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-800 p-3 text-white">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
                      <span>👑</span> Soni Moni Family Member
                    </div>
                    <p className="font-bold text-sm mt-1 truncate">
                      {userData?.name || 'Valued Member'}
                    </p>
                    <p className="text-[11px] text-amber-100/90 truncate">
                      {userData?.email || ''}
                    </p>
                  </div>

                  <div className="flex flex-col p-2 text-sm text-gray-700">
                    <button
                      onClick={() => setShowProfileModal(true)}
                      className="flex items-center gap-2 px-3 py-2 text-left rounded-lg hover:bg-amber-50 hover:text-[#9f3b00] font-medium transition"
                    >
                      <span>👤</span> My Profile & Membership
                    </button>
                    <button
                      onClick={() => navigate('/orders')}
                      className="flex items-center gap-2 px-3 py-2 text-left rounded-lg hover:bg-amber-50 hover:text-[#9f3b00] font-medium transition"
                    >
                      <span>📦</span> Your Orders
                    </button>

                    <div className="border-t my-1"></div>

                    <button
                      onClick={logout}
                      className="flex items-center gap-2 px-3 py-2 text-left rounded-lg hover:bg-red-50 hover:text-red-600 font-medium transition"
                    >
                      <span>🚪</span> Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <img
              src={assets.cart_icon}
              className="w-4 sm:w-5 min-w-4"
              alt=""
            />
            <p className="absolute -right-2 -bottom-2 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[9px]">
              {getCartCount()}
            </p>
          </Link>

          {/* Mobile Menu Icon */}
          <img
            onClick={() => setVisible(true)}
            src={assets.menu_icon}
            className="w-4 sm:w-5 cursor-pointer sm:hidden"
            alt=""
          />
        </div>
      </div>

      {/* 🔹 MOBILE SIDEBAR */}
      <div
        className={`absolute top-0 right-0 bottom-0 bg-white overflow-hidden transition-all duration-300 z-50 ${
          visible ? 'w-full' : 'w-0'
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-4 cursor-pointer"
          >
            <img
              className="h-4 rotate-180"
              src={assets.dropdown_icon}
              alt=""
            />
            <p>Back</p>
          </div>

          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/">
            HOME
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/collection">
            CATEGORIES
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/about">
            ABOUT
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/contact">
            CONTACT
          </NavLink>
        </div>
      </div>

      {/* 👑 SONI MONI FAMILY MEMBER PROFILE MODAL */}
      {showProfileModal && (
        <div
          onClick={() => setShowProfileModal(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative overflow-hidden cursor-default"
          >
            {/* Background Decorative Gradient Header */}
            <div className="bg-gradient-to-r from-[#9f3b00] via-[#c25100] to-[#7a2d00] -mx-6 -mt-6 p-6 text-white text-center relative mb-6">
              {/* Prominent Close (✕) Button */}
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="absolute top-3 right-3 text-white/90 hover:text-white bg-black/30 hover:bg-black/60 w-8 h-8 rounded-full flex items-center justify-center text-base font-bold transition shadow-md z-30 cursor-pointer"
                title="Close"
              >
                ✕
              </button>

              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-3xl mx-auto mb-2 border border-white/30 shadow-inner">
                👑
              </div>
              <h3 className="text-xl font-extrabold tracking-wide">
                SONI MONI FAMILY
              </h3>
              <p className="text-xs text-amber-200 tracking-wider font-semibold uppercase mt-0.5">
                Privilege Member
              </p>
            </div>

            {/* Membership Details Card */}
            <div className="space-y-4 text-gray-800">
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-[#9f3b00] text-white rounded-full flex items-center justify-center font-bold text-xl shadow">
                  {userData?.name ? userData.name.charAt(0).toUpperCase() : 'S'}
                </div>
                <div>
                  <h4 className="font-bold text-base text-gray-900">
                    {userData?.name || 'Soni Moni Member'}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {userData?.email || 'Logged in Member'}
                  </p>
                </div>
              </div>

              <div className="border rounded-xl p-4 bg-gray-50 text-xs space-y-2">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-gray-500 font-medium">Membership Status</span>
                  <span className="bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-full text-[11px]">
                    Active Premium Member
                  </span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-gray-500 font-medium">Family Perks</span>
                  <span className="font-semibold text-gray-700">
                    Exclusive Collection Access & Support
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Store Location</span>
                  <span className="font-semibold text-gray-700">Bawana, Delhi</span>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowProfileModal(false);
                    navigate('/orders');
                  }}
                  className="flex-1 py-2.5 bg-[#9f3b00] text-white font-medium text-xs rounded-xl hover:bg-[#853100] transition shadow cursor-pointer"
                >
                  View Your Orders
                </button>
                <button
                  onClick={logout}
                  className="py-2.5 px-4 bg-red-50 text-red-600 border border-red-200 font-medium text-xs rounded-xl hover:bg-red-600 hover:text-white transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default Navbar
