import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'
import { Link } from 'react-router-dom'

const LatestCollection = () => {
  const { products } = useContext(ShopContext)
  const [latestProducts, setLatestProducts] = useState([])

  useEffect(() => {
    setLatestProducts(products.slice(0, 8))
  }, [products])

  return (
    <section className="w-full py-12 sm:py-16 bg-[#fdfaf8]">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10">

        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <Title text1="OUR" text2="PRODUCTS" />
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            Handpicked ethnic suits with free worldwide shipping
          </p>
        </div>

        {/* RESPONSIVE PRODUCT GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {latestProducts.map((item, index) => (
            <ProductItem
              key={item._id || index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              colours={item.colours}
              colour={item.colour}
            />
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <div className="flex justify-center mt-10 sm:mt-14">
          <Link to="/collection">
            <button
              className="
                px-10 py-3 rounded-full
                bg-[#6b1025] text-[#f9c2d1]
                text-sm font-semibold tracking-wider uppercase
                hover:bg-[#4e0b1b] hover:text-white
                shadow-md hover:shadow-lg transition
              "
            >
              View All Suits
            </button>
          </Link>
        </div>

      </div>
    </section>
  )
}

export default LatestCollection
