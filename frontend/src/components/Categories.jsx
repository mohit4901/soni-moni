import React, { useEffect, useRef, useState } from "react"
import { assets } from "../assets/assets"
import { useNavigate } from "react-router-dom"

const Categories = () => {
  const navigate = useNavigate()
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const items = [
    { img: assets.hero_banner_3, label: "All Suits", value: "" },
    { img: assets.msilk, label: "Silk", value: "Silk" },
    { img: assets.mgeor, label: "Georgette", value: "Georgette" },
    { img: assets.morgan, label: "Organza", value: "Organza" },
    { img: assets.mbur, label: "Burberry", value: "Burberry" },
    { img: assets.mcotton, label: "Cotton", value: "Cotton" },
    { img: assets.mlinen, label: "Linen", value: "Linen" },
  ]

  const updateScrollButtons = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    updateScrollButtons()
    const el = scrollRef.current
    if (!el) return
    el.addEventListener("scroll", updateScrollButtons, { passive: true })
    window.addEventListener("resize", updateScrollButtons)
    return () => {
      el.removeEventListener("scroll", updateScrollButtons)
      window.removeEventListener("resize", updateScrollButtons)
    }
  }, [])

  const scrollByAmount = (delta) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" })
  }

  const handleClick = (subCategory) => {
    if (!subCategory) {
      navigate("/collection")
    } else {
      navigate(`/collection?subCategory=${subCategory}`)
    }
  }

  return (
    <section className="w-full bg-white border-b border-gray-100 py-3 sm:py-4">
      <div className="relative max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10">

        {/* Left Scroll Button */}
        {canScrollLeft && (
          <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center pl-1.5 pr-6 bg-gradient-to-r from-white via-white/90 to-transparent pointer-events-none">
            <button
              type="button"
              onClick={() => scrollByAmount(-220)}
              aria-label="Scroll left"
              className="pointer-events-auto w-8 h-8 rounded-full bg-white border border-[#6b1025]/25 text-[#6b1025] shadow-md hover:bg-[#6b1025] hover:text-white flex items-center justify-center transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          </div>
        )}

        {/* Scrollable Strip */}
        <div
          ref={scrollRef}
          className="
            flex items-start gap-4 sm:gap-7 md:gap-10
            overflow-x-auto no-scrollbar scroll-smooth
            sm:justify-center
            pb-1
          "
        >
          {items.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleClick(item.value)}
              className={`
                group flex-shrink-0 flex flex-col items-center cursor-pointer
                pb-1.5 border-b-2 transition-all duration-200
                ${idx === 0 ? "border-[#6b1025]" : "border-transparent hover:border-[#b64400]"}
              `}
            >
              <div
                className="
                  w-16 h-16 sm:w-20 sm:h-20 md:w-[88px] md:h-[88px]
                  rounded-full overflow-hidden p-[2px]
                  bg-gradient-to-tr from-[#6b1025] via-[#b64400] to-[#f48fb1]
                  shadow-sm group-hover:shadow-md
                  transition-transform duration-300 group-hover:-translate-y-1
                "
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white p-[2px]">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                </div>
              </div>

              <span
                className={`
                  mt-1.5 text-[11px] sm:text-xs md:text-[13px] tracking-wide whitespace-nowrap
                  ${idx === 0 ? "font-bold text-[#6b1025]" : "font-medium text-gray-800 group-hover:text-[#6b1025]"}
                `}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <div className="absolute right-0 top-0 bottom-0 z-10 flex items-center pr-1.5 pl-6 bg-gradient-to-l from-white via-white/90 to-transparent pointer-events-none">
            <button
              type="button"
              onClick={() => scrollByAmount(220)}
              aria-label="Scroll right"
              className="pointer-events-auto w-8 h-8 rounded-full bg-white border border-[#6b1025]/25 text-[#6b1025] shadow-md hover:bg-[#6b1025] hover:text-white flex items-center justify-center transition animate-pulse"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default Categories
