import React, { useContext, useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import { optimizeCloudinaryUrl } from '../utils/cloudinary'

const fallbackImages = [
  { url: assets.gallery_1, name: 'Royal Collection', productId: null },
  { url: assets.gallery_2, name: 'Royal Collection', productId: null },
  { url: assets.gallery_3, name: 'Royal Collection', productId: null },
  { url: assets.gallery_4, name: 'Royal Collection', productId: null },
  { url: assets.gallery_5, name: 'Royal Collection', productId: null },
  { url: assets.gallery_6, name: 'Royal Collection', productId: null },
]

const Gallery = () => {
  const { products = [] } = useContext(ShopContext)
  const sliderRef = useRef(null)

  const galleryItems = useMemo(() => {
    const cloudinaryItems = products
      .filter((p) => Array.isArray(p.image) && p.image.length > 0)
      .map((p) => ({
        url: optimizeCloudinaryUrl(p.image[0], 600),
        name: p.name,
        productId: p._id,
      }))
      .slice(0, 9)

    return cloudinaryItems.length > 0 ? cloudinaryItems : fallbackImages
  }, [products])

  // Auto scroll for mobile
  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const interval = setInterval(() => {
      slider.scrollLeft += 1
      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0
      }
    }, 20)

    return () => clearInterval(interval)
  }, [galleryItems])

  return (
    <div className="w-full py-16 sm:py-24">

      {/* Section Title */}
      <div className="text-center mb-12 sm:mb-14">
        <Title text1="OUR" text2="GALLERY" />
      </div>

      {/* ───────── DESKTOP GRID ───────── */}
      <div className="hidden md:grid max-w-[1300px] mx-auto grid-cols-3 gap-6 lg:gap-8 px-6 lg:px-10">
        {galleryItems.map((item, i) => {
          const card = (
            <div className="group relative aspect-[3/4] rounded-[24px] overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <img
                src={item.url}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium truncate">
                  {item.name}
                </p>
              </div>
            </div>
          )

          return item.productId ? (
            <Link key={`${item.productId}-${i}`} to={`/product/${item.productId}`}>
              {card}
            </Link>
          ) : (
            <div key={i}>{card}</div>
          )
        })}
      </div>

      {/* ───────── MOBILE INFINITE SCROLLER ───────── */}
      <div
        ref={sliderRef}
        className="
          md:hidden
          flex
          gap-4
          overflow-x-scroll
          no-scrollbar
          px-4
        "
      >
        {[...galleryItems, ...galleryItems].map((item, i) => {
          const card = (
            <div className="min-w-[240px] h-[320px] rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100">
              <img
                src={item.url}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          )

          return item.productId ? (
            <Link key={`${item.productId}-${i}`} to={`/product/${item.productId}`}>
              {card}
            </Link>
          ) : (
            <div key={i}>{card}</div>
          )
        })}
      </div>

      {/* VIEW FULL GALLERY BUTTON */}
      <div className="flex justify-center mt-12">
        <Link to="/gallery">
          <button
            className="
              px-10 py-3
              rounded-full
              border border-[#9f3b00]
              text-[#9f3b00]
              text-sm font-medium
              hover:bg-[#9f3b00] hover:text-white
              transition
            "
          >
            View Full Gallery
          </button>
        </Link>
      </div>

    </div>
  )
}

export default Gallery
