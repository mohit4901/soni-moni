import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import { WHATSAPP_NUMBER, WhatsAppIcon } from '../components/WhatsAppFloat';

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

  const availableColours = productData
    ? Array.isArray(productData.colours) && productData.colours.length > 0
      ? productData.colours
      : productData.colour
        ? [productData.colour]
        : []
    : [];

  // ✅ LOGIN CHECK WRAPPER
  const handleAddToCart = () => {
    if (!token) {
      navigate('/login');
      return;
    }
    addToCart(productData._id, size, selectedColour);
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
                src={item}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                alt=""
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="" />
          </div>
        </div>

        {/* -------- Product Info ---------- */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>

          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>
            {currency}{productData.price}
          </p>

          <p className='mt-5 text-gray-500 md:w-4/5'>
            {productData.description}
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

          <div className='flex flex-wrap items-center gap-3'>
            <button
              onClick={handleAddToCart}
              className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'
            >
              ADD TO CART
            </button>

            <button
              type='button'
              onClick={handleWhatsAppQuery}
              className='flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 text-sm font-medium transition shadow-sm'
            >
              <WhatsAppIcon className='w-5 h-5' />
              QUERY ON WHATSAPP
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

      {/* ---------- Description & Review Section ------------- */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>
            An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet.
          </p>
          <p>
            E-commerce websites typically display products or services along with detailed descriptions, images, prices, and variations.
          </p>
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
