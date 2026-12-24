import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const RelatedProducts = ({ category, subCategory, currentProductId }) => {
  const { products } = useContext(ShopContext)
  const [related, setRelated] = useState([])

  useEffect(() => {
    if (products.length > 0) {
      // 1️⃣ same category + same subCategory (best match)
      const primaryMatch = products.filter(item =>
        item._id !== currentProductId &&
        category && item.category === category &&
        subCategory && item.subCategory === subCategory
      )

      // 2️⃣ same category only (fallback)
      const secondaryMatch = products.filter(item =>
        item._id !== currentProductId &&
        category && item.category === category
      )

      // 3️⃣ other products fallback so grid is never empty
      const otherMatch = products.filter(item =>
        item._id !== currentProductId
      )

      const combined = [...primaryMatch, ...secondaryMatch, ...otherMatch]
      const uniqueProducts = Array.from(
        new Map(combined.map(item => [item._id, item])).values()
      )

      setRelated(uniqueProducts.slice(0, 8))
    }
  }, [products, category, subCategory, currentProductId])

  if (related.length === 0) return null

  return (
    <section className="my-16 sm:my-20 w-full">

      {/* Title */}
      <div className="text-center mb-8 sm:mb-12">
        <Title text1="RELATED" text2="PRODUCTS" />
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
        {related.map((item, index) => (
          <ProductItem
            key={item._id || index}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
            colours={item.colours}
            colour={item.colour}
          />
        ))}
      </div>

    </section>
  )
}

export default RelatedProducts
