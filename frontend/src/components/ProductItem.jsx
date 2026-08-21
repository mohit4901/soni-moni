import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ id, image, name, price, colours, colour }) => {
  const { currency } = useContext(ShopContext)

  const colorList = Array.isArray(colours) && colours.length > 0
    ? colours
    : colour
      ? [colour]
      : [];

  return (
    <div className="w-full">
      <Link
        to={`/product/${id}`}
        onClick={() => window.scrollTo(0, 0)}
        className="block h-full"
      >
        {/* CARD */}
        <div className="bg-white rounded-[28px] p-4 shadow-md h-full flex flex-col hover:shadow-lg transition">

          {/* IMAGE AREA */}
          <div className="relative bg-[#f5f5f5] rounded-[20px] h-[180px] sm:h-[220px] flex items-center justify-center">

            {/* Wishlist */}
            <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-[#9f3b00] text-lg">
              ♥
            </div>

            <img
              src={image[0]}
              alt={name}
              className="max-h-[150px] sm:max-h-[170px] max-w-[85%] object-contain"
            />
          </div>

          {/* CONTENT */}
          <div className="mt-4 flex flex-col flex-1">

            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold leading-snug line-clamp-2">
                {name}
              </h3>

              <div className="flex items-center gap-1 text-sm text-gray-500">
                ★ <span>4.5</span>
              </div>
            </div>

            {/* COLOR PREVIEW DOTS */}
            {colorList.length > 0 && (
              <div className="flex items-center gap-1 mt-1.5">
                {colorList.slice(0, 5).map((col, idx) => (
                  <span
                    key={idx}
                    title={col}
                    className="w-2.5 h-2.5 rounded-full border border-black/20 shadow-xs"
                    style={{
                      backgroundColor:
                        col.toLowerCase() === 'white' ? '#ffffff' :
                        col.toLowerCase() === 'red' ? '#EF4444' :
                        col.toLowerCase() === 'pink' ? '#EC4899' :
                        col.toLowerCase() === 'blue' ? '#3B82F6' :
                        col.toLowerCase() === 'navy' ? '#1E3A8A' :
                        col.toLowerCase() === 'green' ? '#10B981' :
                        col.toLowerCase() === 'yellow' ? '#F59E0B' :
                        col.toLowerCase() === 'black' ? '#18181B' :
                        col.toLowerCase() === 'gold' ? '#D4AF37' :
                        col.toLowerCase() === 'maroon' ? '#800000' :
                        col.toLowerCase() === 'beige' ? '#F5F5DC' :
                        col.toLowerCase() === 'purple' ? '#8B5CF6' :
                        col.toLowerCase() === 'wine' ? '#722F37' : '#9CA3AF'
                    }}
                  />
                ))}
                {colorList.length > 5 && (
                  <span className="text-[10px] text-gray-500 font-medium ml-0.5">
                    +{colorList.length - 5}
                  </span>
                )}
              </div>
            )}

            <div className="flex-1"></div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-lg font-semibold">
                {currency}{price}
              </p>

              <button
                type="button"
                className="
                  px-4 py-1.5
                  rounded-full
                  border
                  border-[#9f3b00]
                  text-xs
                  font-medium
                  text-[#9f3b00]
                  hover:bg-[#9f3b00]
                  hover:text-white
                  transition
                "
              >
                Add to cart
              </button>
            </div>

          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductItem
