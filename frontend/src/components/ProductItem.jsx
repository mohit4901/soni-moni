import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'
import { optimizeCloudinaryUrl } from '../utils/cloudinary'

const getColorHex = (col) => {
  const c = col.toLowerCase()
  if (c === 'white') return '#ffffff'
  if (c === 'red') return '#EF4444'
  if (c === 'pink') return '#EC4899'
  if (c === 'blue') return '#3B82F6'
  if (c === 'navy') return '#1E3A8A'
  if (c === 'green') return '#10B981'
  if (c === 'yellow') return '#F59E0B'
  if (c === 'black') return '#18181B'
  if (c === 'gold') return '#D4AF37'
  if (c === 'maroon') return '#800000'
  if (c === 'beige') return '#F5F5DC'
  if (c === 'purple') return '#8B5CF6'
  if (c === 'wine') return '#722F37'
  return '#9CA3AF'
}

const ProductItem = ({ id, image, name, price, colours, colour }) => {
  const { currency } = useContext(ShopContext)

  const colorList = Array.isArray(colours) && colours.length > 0
    ? colours
    : colour
      ? [colour]
      : []

  const rawImg = Array.isArray(image) ? image[0] : image
  const imgSrc = optimizeCloudinaryUrl(rawImg, 500)

  return (
    <Link
      to={`/product/${id}`}
      onClick={() => window.scrollTo(0, 0)}
      className="group block h-full"
    >
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">

        {/* FULL-BLEED IMAGE AREA */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f7f3f0]">
          <img
            src={imgSrc}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Rating Pill */}
          <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center gap-1 text-[11px] font-semibold text-gray-800">
            <span className="text-amber-500">★</span>
            <span>4.5</span>
          </div>

          {/* Free Shipping Tag */}
          <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#6b1025]/90 backdrop-blur-sm text-[#f9c2d1] text-[10px] font-semibold tracking-wide">
            FREE SHIP
          </div>
        </div>

        {/* DETAILS AREA */}
        <div className="p-3 sm:p-4 flex flex-col flex-1">
          <h3 className="text-[13px] sm:text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-[2.45rem] group-hover:text-[#6b1025] transition-colors">
            {name}
          </h3>

          {/* COLOR DOTS */}
          {colorList.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2">
              {colorList.slice(0, 5).map((col, idx) => (
                <span
                  key={idx}
                  title={col}
                  className="w-3 h-3 rounded-full border border-black/15 shadow-xs"
                  style={{ backgroundColor: getColorHex(col) }}
                />
              ))}
              {colorList.length > 5 && (
                <span className="text-[10px] text-gray-500 font-medium">
                  +{colorList.length - 5}
                </span>
              )}
            </div>
          )}

          <div className="flex-1" />

          {/* PRICE */}
          <div className="mt-2.5 flex items-baseline justify-between gap-2">
            <p className="text-[16px] sm:text-[18px] font-bold text-gray-900">
              {currency}{price}
            </p>
            <span className="text-[11px] text-green-600 font-medium whitespace-nowrap">
              Free delivery
            </span>
          </div>

          {/* ACTION BUTTON */}
          <button
            type="button"
            className="
              mt-3 w-full py-2 rounded-lg
              border border-[#6b1025] text-[#6b1025]
              text-xs font-semibold tracking-wider uppercase whitespace-nowrap
              group-hover:bg-[#6b1025] group-hover:text-white
              transition-colors duration-200
            "
          >
            View & Buy
          </button>
        </div>

      </div>
    </Link>
  )
}

export default ProductItem
