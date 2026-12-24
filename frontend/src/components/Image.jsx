import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import Title from './Title'

const occasions = [
  {
    id: 'office',
    title: 'Office Wear',
    tagline: 'Graceful cotton & linen suits for effortless everyday elegance',
    img: assets.occasion_office,
    link: '/collection?subCategory=Cotton',
    badge: 'Subtle & Smart',
  },
  {
    id: 'bridal',
    title: 'Bridal Wear',
    tagline: 'Royal zari & zardozi suits crafted for every bride’s moment',
    img: assets.occasion_bridal,
    link: '/collection?subCategory=Silk',
    badge: 'Royal Edition',
  },
  {
    id: 'daily',
    title: 'Daily Wear',
    tagline: 'Breezy hand-block prints & soft mul-mul comfort all day',
    img: assets.occasion_daily,
    link: '/collection?subCategory=Cotton',
    badge: 'Comfort First',
  },
  {
    id: 'festive',
    title: 'Festive Wear',
    tagline: 'Vibrant silk & gota-patti ensembles made to shine',
    img: assets.occasion_festive,
    link: '/collection?subCategory=Organza',
    badge: 'Celebration Ready',
  },
]

const OccasionCarousel = () => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % occasions.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [paused])

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + occasions.length) % occasions.length)
  }

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % occasions.length)
  }

  return (
    <section
      className="w-full py-12 sm:py-16 bg-gradient-to-b from-[#fff5f6] via-[#fdf3ee] to-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <Title text1="SHOP BY" text2="OCCASION" />
          <p className="mt-2 text-xs sm:text-sm text-gray-600">
            Four timeless styles curated for every moment of your life
          </p>
        </div>

        {/* Quick Occasion Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-7">
          {occasions.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrent(idx)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                current === idx
                  ? 'bg-[#6b1025] text-[#f9c2d1] shadow-md'
                  : 'bg-white text-gray-700 border border-[#e7cfc8] hover:border-[#6b1025] hover:text-[#6b1025]'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* ───────── MOBILE / TABLET CAROUSEL ───────── */}
        <div className="lg:hidden relative">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {occasions.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(item.link)}
                  className="min-w-full relative h-[480px] sm:h-[560px] cursor-pointer"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#6b1025]/90 text-[#f9c2d1] text-[11px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                    {item.badge}
                  </span>

                  {/* Text Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                    <h3 className="prata-regular text-3xl sm:text-4xl leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/90 max-w-md">
                      {item.tagline}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(item.link)
                      }}
                      className="mt-4 px-6 py-2.5 rounded-full bg-white text-[#6b1025] text-xs font-bold tracking-wider uppercase hover:bg-[#f9c2d1] transition"
                    >
                      Explore Suits →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prev / Next Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous occasion"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#6b1025] shadow-lg flex items-center justify-center transition"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next occasion"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#6b1025] shadow-lg flex items-center justify-center transition"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-5">
            {occasions.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to ${occasions[i].title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === i ? 'w-8 bg-[#6b1025]' : 'w-2 bg-[#6b1025]/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ───────── DESKTOP 4-CARD INTERACTIVE CAROUSEL ───────── */}
        <div className="hidden lg:grid grid-cols-4 gap-5">
          {occasions.map((item, idx) => {
            const isActive = current === idx
            return (
              <div
                key={item.id}
                onMouseEnter={() => setCurrent(idx)}
                onClick={() => navigate(item.link)}
                className={`group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ${
                  isActive
                    ? 'ring-2 ring-[#6b1025] shadow-2xl -translate-y-1.5'
                    : 'shadow-md hover:shadow-xl'
                }`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#6b1025]/90 text-[#f9c2d1] text-[10px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                  {item.badge}
                </span>

                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <h3 className="prata-regular text-2xl xl:text-[26px] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs xl:text-[13px] text-white/85 leading-relaxed line-clamp-2">
                    {item.tagline}
                  </p>
                  <span
                    className={`mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                      isActive
                        ? 'bg-[#f9c2d1] text-[#6b1025]'
                        : 'bg-white/95 text-[#6b1025] group-hover:bg-[#f9c2d1]'
                    }`}
                  >
                    Explore →
                  </span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default OccasionCarousel
