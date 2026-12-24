import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'
import { WHATSAPP_NUMBER, WhatsAppIcon } from '../components/WhatsAppFloat'
import { optimizeCloudinaryUrl } from '../utils/cloudinary'

const ORDER_STEPS = [
  'Order Placed',
  'Packing',
  'Shipped',
  'Out for delivery',
  'Delivered'
]

const Orders = () => {

  const { backendUrl, token, currency } = useContext(ShopContext)
  const [orderData, setOrderData] = useState([])
  const [openTracker, setOpenTracker] = useState(null)

  const loadOrderData = async () => {
    try {
      if (!token) return

      const response = await axios.post(
        backendUrl + '/api/order/userorders',
        {},
        { headers: { token } }
      )

      if (response.data.success) {
        let allOrdersItem = []
        response.data.orders.forEach(order => {
          order.items.forEach(item => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              paymentMethod: order.paymentMethod,
              date: order.date,
              orderId: order._id
            })
          })
        })
        setOrderData(allOrdersItem)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [token])

  const getStepIndex = (status) =>
    ORDER_STEPS.indexOf(status)

  const handleOrderWhatsApp = (item) => {
    const details = [
      'Hello Moni Soni Royal Collection! I have a query regarding my order:',
      `Order ID: ${item.orderId}`,
      `Suit: ${item.name || 'Order Item'}`,
      `Qty: ${item.quantity} | Size: ${item.size || 'Free'}`,
      (item.instruction || item.colour || item.color)
        ? `Color: ${item.instruction || item.colour || item.color}`
        : null,
      `Current Status: ${item.status}`,
      `Date: ${new Date(item.date).toDateString()}`,
    ].filter(Boolean).join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className='border-t pt-16'>

      <div className='text-2xl mb-6'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div>
        {orderData.length === 0 && (
          <div className='py-14 text-center text-sm text-gray-500 border rounded-2xl bg-[#fdfaf8]'>
            No confirmed orders yet. Once your Razorpay payment is complete, your orders will appear here.
          </div>
        )}
        {orderData.map((item, index) => {
          const currentStep = getStepIndex(item.status)

          return (
            <div
              key={index}
              className='py-4 border-b text-gray-700 flex flex-col gap-4'
            >

              {/* ORDER BASIC INFO */}
              <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
                <div className='flex gap-6 text-sm'>
                  <img
                    className='w-16 sm:w-20 h-20 sm:h-24 object-cover object-top rounded-lg bg-gray-100 flex-shrink-0'
                    src={optimizeCloudinaryUrl(item.image?.[0] || "", 180)}
                    loading='lazy'
                    alt={item.name}
                  />
                  <div>
                    <p className='font-medium'>{item.name}</p>
                    <p className='mt-1'>
                      {currency}{item.price} × {item.quantity}
                    </p>
                    <p className='mt-1 text-gray-400'>
                      Size: {item.size || 'Free'}
                    </p>
                    {(item.instruction || item.colour || item.color) && (
                      <p className='mt-1 text-xs text-[#9f3b00] font-medium'>
                        Color: {item.instruction || item.colour || item.color}
                      </p>
                    )}
                    <p className='mt-1 text-gray-400'>
                      {new Date(item.date).toDateString()}
                    </p>
                    <p className='mt-1 text-gray-400'>
                      Payment: {item.paymentMethod}
                    </p>
                  </div>
                </div>

                {/* STATUS + BUTTONS */}
                <div className='flex flex-wrap items-center justify-between gap-3 md:w-1/2'>
                  <div className='flex items-center gap-2'>
                    <span className='w-2 h-2 rounded-full bg-green-500'></span>
                    <p className='text-sm font-medium'>{item.status}</p>
                  </div>

                  <div className='flex items-center gap-2'>
                    <button
                      type='button'
                      onClick={() => handleOrderWhatsApp(item)}
                      className='inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition'
                    >
                      <WhatsAppIcon className='w-4 h-4' />
                      WhatsApp Query
                    </button>

                    <button
                      type='button'
                      onClick={() =>
                        setOpenTracker(
                          openTracker === index ? null : index
                        )
                      }
                      className='border border-gray-300 px-3.5 py-2 text-xs sm:text-sm rounded-md hover:bg-gray-100 transition'
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              </div>

              {/* 🔽 TRACKING PANEL */}
              {openTracker === index && (
                <div className='mt-2 bg-[#fdfaf8] border border-[#efe0d9] rounded-xl p-4 space-y-4'>
                  <div className='flex flex-col sm:flex-row sm:justify-between gap-4'>
                    {ORDER_STEPS.map((step, i) => (
                      <div
                        key={i}
                        className='flex sm:flex-col items-center gap-2 sm:flex-1'
                      >
                        <div
                          className={`
                            w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
                            ${i <= currentStep
                              ? 'bg-[#6b1025] text-white'
                              : 'bg-gray-300 text-gray-600'
                            }
                          `}
                        >
                          {i + 1}
                        </div>
                        <p
                          className={`
                            text-xs sm:text-sm text-center
                            ${i <= currentStep
                              ? 'text-[#6b1025] font-medium'
                              : 'text-gray-400'
                            }
                          `}
                        >
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className='pt-3 border-t border-[#efe0d9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-600'>
                    <p>
                      Need courier tracking link or delivery update? Ask our team directly on WhatsApp.
                    </p>
                    <button
                      type='button'
                      onClick={() => handleOrderWhatsApp(item)}
                      className='flex-shrink-0 inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-2 rounded-full font-semibold transition'
                    >
                      <WhatsAppIcon className='w-3.5 h-3.5' />
                      Ask Delivery Status
                    </button>
                  </div>
                </div>
              )}

            </div>
          )
        })}
      </div>

    </div>
  )
}

export default Orders
