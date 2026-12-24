import React, { useContext, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'
import { optimizeCloudinaryUrl } from '../utils/cloudinary'
import { updatePageSEO } from '../utils/seo'

const Gallery = () => {
  const { products = [], loading } = useContext(ShopContext)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    updatePageSEO({
      title: 'Suit Gallery',
      description: 'Browse our complete lookbook gallery of silk, organza, georgette, cotton & bridal suits from Moni Soni Royal Collection.',
      path: '/gallery',
    })
  }, [])

  const cloudinaryImages = useMemo(() => {
    return products.flatMap((product) =>
      (Array.isArray(product.image) ? product.image : []).map((url, idx) => ({
        id: `${product._id}-${idx}`,
        productId: product._id,
        name: product.name,
        price: product.price,
        url,
        thumbUrl: optimizeCloudinaryUrl(url, 500),
        fullUrl: optimizeCloudinaryUrl(url, 1200),
      }))
    )
  }, [products])

  return (
    <div className='border-t pt-8 pb-20'>

      {/* Page Title */}
      <div className='text-2xl text-center mb-10'>
        <Title text1={'OUR'} text2={'GALLERY'} />
        <p className='text-sm text-gray-500 mt-2'>
          A glimpse of our royal collection and boutique style
        </p>
      </div>

      {/* Loading State */}
      {loading && cloudinaryImages.length === 0 ? (
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5'>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className='aspect-[3/4] rounded-xl bg-gray-200 animate-pulse' />
          ))}
        </div>
      ) : (
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5'>
          {cloudinaryImages.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className='group relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300'
            >
              <img
                src={item.thumbUrl}
                alt={item.name}
                loading='lazy'
                decoding='async'
                className='w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500'
              />
              <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                <p className='text-white text-xs sm:text-sm font-medium truncate'>
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className='fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4'
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className='relative bg-white rounded-2xl overflow-hidden max-w-lg w-full shadow-2xl'
          >
            <button
              type='button'
              onClick={() => setSelectedImage(null)}
              className='absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center text-sm font-bold'
              aria-label='Close preview'
            >
              ✕
            </button>
            <img
              src={selectedImage.fullUrl || selectedImage.url}
              alt={selectedImage.name}
              className='w-full max-h-[75vh] object-contain bg-black'
            />
            <div className='p-4 flex items-center justify-between gap-4'>
              <div className='min-w-0'>
                <h3 className='font-semibold text-gray-900 truncate'>
                  {selectedImage.name}
                </h3>
                {selectedImage.price !== undefined && (
                  <p className='text-sm text-[#b64400] font-medium'>
                    ₹{selectedImage.price}
                  </p>
                )}
              </div>
              <Link
                to={`/product/${selectedImage.productId}`}
                onClick={() => setSelectedImage(null)}
                className='flex-shrink-0 px-4 py-2 rounded-full bg-[#b64400] hover:bg-[#963600] text-white text-xs font-medium transition'
              >
                View Suit
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Gallery
