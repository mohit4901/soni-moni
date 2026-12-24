import React from "react"
import { assets } from "../assets/assets"
import { useNavigate } from "react-router-dom"

const Categories = () => {
  const navigate = useNavigate()

  const items = [
    { img: assets.hero_banner_3, label: "All Suits", value: "" },
    { img: assets.msilk, label: "Silk", value: "Silk" },
    { img: assets.mgeor, label: "Georgette", value: "Georgette" },
    { img: assets.morgan, label: "Organza", value: "Organza" },
    { img: assets.mbur, label: "Burberry", value: "Burberry" },
    { img: assets.mcotton, label: "Cotton", value: "Cotton" },
    { img: assets.mlinen, label: "Linen", value: "Linen" },
  ]

  const handleClick = (subCategory) => {
    if (!subCategory) {
      navigate("/collection")
    } else {
      navigate(`/collection?subCategory=${subCategory}`)
    }
  }

  return (
    <section className="w-full bg-white border-b border-gray-100 py-3 sm:py-4">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10">
        <div
          className="
            flex items-start gap-4 sm:gap-7 md:gap-10
            overflow-x-auto no-scrollbar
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
                className={`
                  w-16 h-16 sm:w-20 sm:h-20 md:w-[88px] md:h-[88px]
                  rounded-full overflow-hidden p-[2px]
                  bg-gradient-to-tr from-[#6b1025] via-[#b64400] to-[#f48fb1]
                  shadow-sm group-hover:shadow-md
                  transition-transform duration-300 group-hover:-translate-y-1
                `}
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
      </div>
    </section>
  )
}

export default Categories
