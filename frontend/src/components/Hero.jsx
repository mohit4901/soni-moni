import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"

const slides = [
  {
    img: assets.hero_banner_1,
    title: "New Arrival",
    subtitle: "Fresh Drops. Timeless Style",
    btn: "SHOP NOW",
  },
  {
    img: assets.hero_banner_2,
    title: "UP TO 30% OFF",
    subtitle: "On Selected Styles",
    btn: "SHOP SALE",
  },
  {
    img: assets.hero_banner_3,
    title: "SUITS UNDER ₹1500",
    subtitle: "Style That Fits Your Budget",
    btn: "EXPLORE SUITS",
  },
]

const Hero = () => {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="w-full overflow-hidden">

      {/* Slider Wrapper */}
      <div className="relative w-full overflow-hidden">

      {/* Slider Container */}
      <div
        className="
          w-full
          overflow-hidden
          h-[56vw]
          min-h-[260px]
          sm:h-[64vh]
          lg:h-[calc(100vh-260px)]
          lg:min-h-[460px]
          lg:max-h-[760px]
        "
      >
        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="min-w-full h-full relative"
            >
              {/* Image */}
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover object-[70%_20%]"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 w-full">
                  <div className="max-w-xl">
                    <h1 className="prata-regular text-3xl sm:text-5xl lg:text-[60px] text-white leading-tight drop-shadow-sm">
                      {slide.title}
                    </h1>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-white/90">
                      {slide.subtitle}
                    </p>

                    <button
                      onClick={() => navigate("/collection")}
                      className="mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-white text-black text-xs sm:text-sm font-medium tracking-wider hover:bg-[#b64400] hover:text-white transition duration-300 shadow-lg"
                    >
                      {slide.btn}
                    </button>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              current === i ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      </div>

      {/* Trust / How-it-works Strip */}
      <div className="w-full bg-[#6b1025] text-[#f9c2d1] py-3 px-4">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-8 md:gap-14 text-[12px] sm:text-[13px] font-medium tracking-wide text-center">
          <p className="flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-[#f9c2d1] text-[10px]">1</span>
            Handpicked Royal Ethnic Suits
          </p>
          <p className="flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-[#f9c2d1] text-[10px]">2</span>
            Free Worldwide Shipping (₹0 Delivery)
          </p>
          <p className="flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-[#f9c2d1] text-[10px]">3</span>
            Easy Online Checkout & WhatsApp Support
          </p>
        </div>
      </div>

    </section>
  )
}

export default Hero
