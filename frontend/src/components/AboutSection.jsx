import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import Title from './Title'

const AboutSection = () => {
  return (
    <section className="w-full py-14 sm:py-20 bg-[#fdfaf8] border-y border-[#efe0d9]">
      <div className="max-w-[1250px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">

        {/* BRAND EMBLEM */}
        <div className="flex flex-col items-center md:order-2">
          <div className="w-[230px] h-[230px] sm:w-[290px] sm:h-[290px] rounded-full bg-white p-6 sm:p-8 shadow-lg ring-1 ring-[#6b1025]/15 flex items-center justify-center relative">
            <div className="absolute inset-2.5 rounded-full border border-dashed border-[#c9a295]" />
            <img
              src={assets.logo_nav}
              alt="Moni Soni Royal Collection"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
          <p className="mt-4 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#6b1025]">
            Est. 2013 • Bawana, Delhi
          </p>
        </div>

        {/* CONTENT */}
        <div className="text-center md:text-left md:order-1">
          <div className="mb-3">
            <Title text1="ABOUT" text2="US" />
          </div>

          <h2 className="prata-regular text-2xl sm:text-3xl text-gray-900 leading-snug">
            Timeless Indian Suits, Curated With Trust
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] text-gray-600 leading-7">
            We celebrate the beauty of Indian ethnic wear with pure fabrics,
            fine embroidery, and honest craftsmanship. From everyday mul-mul
            cotton suits to festive organza and bridal ensembles, every piece
            is chosen to make you feel graceful and confident.
          </p>

          <div className="mt-6 pt-5 border-t border-[#e8d5ce] grid grid-cols-3 gap-4 max-w-sm mx-auto md:mx-0">
            <div>
              <p className="prata-regular text-xl sm:text-2xl text-[#6b1025]">2013</p>
              <p className="text-[11px] text-gray-500">Showroom Since</p>
            </div>
            <div>
              <p className="prata-regular text-xl sm:text-2xl text-[#6b1025]">100%</p>
              <p className="text-[11px] text-gray-500">Original Suits</p>
            </div>
            <div>
              <p className="prata-regular text-xl sm:text-2xl text-[#6b1025]">₹0</p>
              <p className="text-[11px] text-gray-500">Free Shipping</p>
            </div>
          </div>

          <div className="mt-7">
            <Link
              to="/about"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full border border-[#6b1025] text-[#6b1025] text-xs font-semibold tracking-wider uppercase hover:bg-[#6b1025] hover:text-white transition"
            >
              Read Our Story →
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AboutSection
