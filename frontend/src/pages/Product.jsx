import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import { WHATSAPP_NUMBER, WhatsAppIcon } from '../components/WhatsAppFloat';
import CartTruckButton from '../components/CartTruckButton';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';
import { updatePageSEO } from '../utils/seo';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addToCart, token, navigate } = useContext(ShopContext);

  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [selectedColour, setSelectedColour] = useState('');

  const fetchProductData = () => {
    const product = products.find(item => item._id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image[0]);
      const cols = Array.isArray(product.colours) && product.colours.length > 0
        ? product.colours
        : product.colour
          ? [product.colour]
          : [];
      if (cols.length > 0) setSelectedColour(cols[0]);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  // Dynamic SEO + Product JSON-LD Schema for Google Rich Results
  useEffect(() => {
    if (!productData) return;
    const rawImg = Array.isArray(productData.image) ? productData.image[0] : productData.image;
    const seoImg = optimizeCloudinaryUrl(rawImg, 1000);
    const desc =
      productData.description ||
      `Buy ${productData.name} at Moni Soni Royal Collection. ${productData.subCategory || 'Ethnic'} suit with free worldwide shipping (₹0 delivery).`;

    updatePageSEO({
      title: `${productData.name} — ₹${productData.price}`,
      description: desc,
      path: `/product/${productData._id}`,
      image: seoImg,
      type: 'product',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: productData.name,
        image: Array.isArray(productData.image)
          ? productData.image.map((u) => optimizeCloudinaryUrl(u, 1000))
          : [seoImg],
        description: desc,
        brand: {
          '@type': 'Brand',
          name: 'Moni Soni Royal Collection',
        },
        offers: {
          '@type': 'Offer',
          url: `https://monisoniroyalcollection.in/product/${productData._id}`,
          priceCurrency: 'INR',
          price: productData.price,
          availability: 'https://schema.org/InStock',
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: '0',
              currency: 'INR',
            },
          },
        },
      },
    });
  }, [productData]);

  const availableColours = productData
    ? Array.isArray(productData.colours) && productData.colours.length > 0
      ? productData.colours
      : productData.colour
        ? [productData.colour]
        : []
    : [];

  // ✅ LOGIN CHECK WRAPPER (returns false when not logged in so truck animation skips)
  const handleAddToCart = () => {
    if (!token) {
      navigate('/login');
      return false;
    }
    addToCart(productData._id, size, selectedColour);
    return true;
  };

  // ✅ WHATSAPP QUERY HANDLER
  const handleWhatsAppQuery = () => {
    const details = [
      `Hello Moni Soni Royal Collection! I have a query about this suit:`,
      `*${productData.name}*`,
      `Price: ${currency}${productData.price}`,
      size ? `Size: ${size}` : null,
      selectedColour ? `Colour: ${selectedColour}` : null,
      `Link: ${window.location.href}`,
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>

      {/*----------- Product Data-------------- */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/*---------- Product Images------------- */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img
                key={index}
                onClick={() => setImage(item)}
                src={optimizeCloudinaryUrl(item, 220)}
                loading='lazy'
                decoding='async'
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                alt={`${productData.name} view ${index + 1}`}
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            <img
              className='w-full h-auto'
              src={optimizeCloudinaryUrl(image, 950)}
              decoding='async'
              alt={productData.name}
            />
          </div>
        </div>

        {/* -------- Product Info ---------- */}
        <div className='flex-1'>
          <h1 className='font-semibold text-2xl sm:text-3xl text-gray-900 mt-2'>
            {productData.name}
          </h1>

          {productData.subCategory && (
            <p className='mt-1.5 text-xs font-semibold uppercase tracking-widest text-[#6b1025]'>
              {productData.subCategory} Collection • Moni Soni Royal Collection
            </p>
          )}

          <div className='mt-5 flex items-baseline gap-3'>
            <p className='text-3xl font-bold text-gray-900'>
              {currency}{productData.price}
            </p>
            <span className='px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-xs font-semibold'>
              Free Shipping
            </span>
          </div>

          <p className='mt-5 text-gray-600 leading-relaxed md:w-4/5'>
            {productData.description ||
              `Experience timeless elegance with ${productData.name} from Moni Soni Royal Collection. Crafted with rich fabric and fine detailing, ideal for festive celebrations, family gatherings, and graceful everyday wear.`}
          </p>

          {/* -------- Sizes (only if available) ---------- */}
          {productData.sizes && productData.sizes.length > 0 && (
            <div className='flex flex-col gap-3 my-6'>
              <p className='font-medium text-sm text-gray-700'>Select Size</p>
              <div className='flex gap-2'>
                {productData.sizes.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSize(item)}
                    className={`border py-2 px-4 bg-gray-100 font-medium text-xs rounded transition-all ${
                      item === size ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-sm font-semibold' : 'hover:border-gray-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* -------- Colors (only if available) ---------- */}
          {availableColours.length > 0 && (
            <div className='flex flex-col gap-3 my-6'>
              <p className='font-medium text-sm text-gray-700 flex items-center gap-2'>
                Available Colors:
                {selectedColour && (
                  <span className='font-bold text-[#9f3b00] capitalize'>
                    {selectedColour}
                  </span>
                )}
              </p>
              <div className='flex flex-wrap gap-2'>
                {availableColours.map((item, index) => {
                  const isSelected = item === selectedColour;
                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedColour(item)}
                      className={`border py-1.5 px-3.5 rounded-full text-xs font-medium transition-all flex items-center gap-2 ${
                        isSelected
                          ? 'border-black bg-black text-white shadow-md'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/20 flex-shrink-0"
                        style={{
                          backgroundColor:
                            item.toLowerCase() === 'white' ? '#ffffff' :
                            item.toLowerCase() === 'red' ? '#EF4444' :
                            item.toLowerCase() === 'pink' ? '#EC4899' :
                            item.toLowerCase() === 'blue' ? '#3B82F6' :
                            item.toLowerCase() === 'navy' ? '#1E3A8A' :
                            item.toLowerCase() === 'green' ? '#10B981' :
                            item.toLowerCase() === 'yellow' ? '#F59E0B' :
                            item.toLowerCase() === 'black' ? '#18181B' :
                            item.toLowerCase() === 'gold' ? '#D4AF37' :
                            item.toLowerCase() === 'maroon' ? '#800000' :
                            item.toLowerCase() === 'beige' ? '#F5F5DC' :
                            item.toLowerCase() === 'purple' ? '#8B5CF6' :
                            item.toLowerCase() === 'wine' ? '#722F37' : '#9CA3AF'
                        }}
                      />
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className='flex flex-wrap items-start gap-3 mt-2'>
            <div className='w-full sm:w-[260px]'>
              <CartTruckButton
                label='Add to Cart'
                price={`${currency}${productData.price}`}
                doneLabel='Added to Cart'
                eta='Free Worldwide Shipping'
                badgeText='Moni Soni'
                accent='#6b1025'
                onAdd={handleAddToCart}
                onViewCart={() => navigate('/cart')}
              />
            </div>

            <button
              type='button'
              onClick={handleWhatsAppQuery}
              className='h-[52px] inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 rounded-full text-sm font-semibold transition shadow-sm'
            >
              <WhatsAppIcon className='w-5 h-5' />
              Query on WhatsApp
            </button>
          </div>

          <hr className='mt-8 sm:w-4/5' />

          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original product.</p>
            <p>Cash on delivery is not available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* ---------- Product Description Section ------------- */}
      <div className='mt-16 sm:mt-20'>
        <div className='inline-flex items-center border-b-2 border-[#6b1025] px-1 pb-2.5 mb-5'>
          <h2 className='text-sm sm:text-base font-semibold tracking-wider uppercase text-[#6b1025]'>
            Product Description & Details
          </h2>
        </div>

        <div className='rounded-2xl border border-[#f2d6c9] bg-[#fdfaf8] p-5 sm:p-8 shadow-sm'>
          {/* Main Narrative */}
          <div className='space-y-3 text-sm sm:text-[15px] text-gray-700 leading-7'>
            <p>
              Elevate your ethnic wardrobe with <span className='font-semibold text-gray-900'>{productData.name}</span>,
              thoughtfully curated by <span className='font-semibold text-[#6b1025]'>Moni Soni Royal Collection</span>.
              {productData.description ? ` ${productData.description}` : ''}
            </p>
            <p>
              Designed for effortless grace and all-day comfort, this piece pairs traditional craftsmanship
              with a refined silhouette — perfect for weddings, festive occasions, family celebrations, or
              elevated everyday styling.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className='mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
            <div className='bg-white rounded-xl border border-gray-100 p-4'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>Fabric</p>
              <p className='mt-1 text-sm font-semibold text-gray-900'>
                {productData.subCategory || 'Premium Ethnic Fabric'}
              </p>
            </div>
            <div className='bg-white rounded-xl border border-gray-100 p-4'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>Category</p>
              <p className='mt-1 text-sm font-semibold text-gray-900'>
                {productData.category || 'Women Ethnic Wear'}
              </p>
            </div>
            {availableColours.length > 0 && (
              <div className='bg-white rounded-xl border border-gray-100 p-4'>
                <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>Available Colours</p>
                <p className='mt-1 text-sm font-semibold text-gray-900 capitalize'>
                  {availableColours.join(', ')}
                </p>
              </div>
            )}
            <div className='bg-white rounded-xl border border-gray-100 p-4'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>Occasion</p>
              <p className='mt-1 text-sm font-semibold text-gray-900'>
                Festive, Party & Family Wear
              </p>
            </div>
            <div className='bg-white rounded-xl border border-gray-100 p-4'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>Shipping</p>
              <p className='mt-1 text-sm font-semibold text-green-700'>
                Free Worldwide Delivery (₹0)
              </p>
            </div>
            <div className='bg-white rounded-xl border border-gray-100 p-4'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>Showroom</p>
              <p className='mt-1 text-sm font-semibold text-gray-900'>
                Bawana, Delhi (Since 2013)
              </p>
            </div>
          </div>

          {/* Care & Support */}
          <div className='mt-6 pt-5 border-t border-[#f2d6c9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-gray-600'>
            <p>
              <span className='font-semibold text-gray-900'>Care Instructions:</span>{' '}
              Dry clean recommended to preserve embroidery and fabric sheen. Iron gently on reverse side.
            </p>
            <button
              type='button'
              onClick={handleWhatsAppQuery}
              className='flex-shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold transition'
            >
              <WhatsAppIcon className='w-4 h-4' />
              Ask About This Suit
            </button>
          </div>
        </div>
      </div>

      {/* --------- Related Products ---------- */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
        currentProductId={productData._id}
      />

    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
