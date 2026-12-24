import React, { useContext, useMemo, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import { optimizeCloudinaryUrl } from '../utils/cloudinary'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {
  const [method, setMethod] = useState('razorpay')
  const [submitting, setSubmitting] = useState(false)
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    currency,
    products,
  } = useContext(ShopContext)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: 'India',
    phone: '',
  })

  const orderItems = useMemo(() => {
    const list = []
    for (const productId in cartItems) {
      for (const variant in cartItems[productId]) {
        const itemData = cartItems[productId][variant]
        const quantity = typeof itemData === 'number' ? itemData : itemData?.quantity || 0
        const instruction = typeof itemData === 'object' ? itemData?.instruction || '' : ''
        if (quantity > 0) {
          const product = products.find((p) => p._id === productId)
          if (product) {
            list.push({
              productId: product._id,
              name: product.name,
              price: product.price,
              size: variant,
              quantity,
              instruction,
              image: product.image,
            })
          }
        }
      }
    }
    return list
  }, [cartItems, products])

  const totalAmount = getCartAmount() + (getCartAmount() === 0 ? 0 : delivery_fee)

  const onChangeHandler = (event) => {
    const { name, value } = event.target
    setFormData((data) => ({ ...data, [name]: value }))
  }

  const initPay = (order, serverKey) => {
    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || serverKey
    if (!razorpayKey) {
      toast.error('Payment key is missing. Please contact support.')
      setSubmitting(false)
      return
    }
    if (!window.Razorpay) {
      toast.error('Payment gateway is still loading. Please try again in a second.')
      setSubmitting(false)
      return
    }

    const options = {
      key: razorpayKey,
      amount: order.amount,
      currency: order.currency,
      name: 'Moni Soni Royal Collection',
      description: `Order for ${orderItems.length} item${orderItems.length > 1 ? 's' : ''}`,
      order_id: order.id,
      receipt: order.receipt,
      prefill: {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: '#6b1025',
      },
      modal: {
        ondismiss: () => setSubmitting(false),
      },
      handler: async (response) => {
        try {
          const { data } = await axios.post(
            backendUrl + '/api/order/verifyRazorpay',
            response,
            { headers: { token } }
          )
          if (data.success) {
            toast.success('Order placed successfully!')
            setCartItems({})
            navigate('/orders')
          } else {
            toast.error(data.message || 'Payment verification failed')
          }
        } catch (error) {
          console.log(error)
          toast.error(error?.message || 'Payment verification failed')
        } finally {
          setSubmitting(false)
        }
      },
    }

    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (resp) => {
      toast.error(resp?.error?.description || 'Payment failed. Please try again.')
      setSubmitting(false)
    })
    rzp.open()
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    if (!token) {
      toast.info('Please login to place your order.')
      navigate('/login')
      return
    }

    if (orderItems.length === 0) {
      toast.error('Your cart is empty.')
      navigate('/collection')
      return
    }

    if (submitting) return
    setSubmitting(true)

    try {
      const orderData = {
        address: formData,
        items: orderItems,
        amount: totalAmount,
      }

      if (method === 'razorpay') {
        const responseRazorpay = await axios.post(
          backendUrl + '/api/order/razorpay',
          orderData,
          { headers: { token } }
        )

        if (responseRazorpay.data.success) {
          initPay(responseRazorpay.data.order, responseRazorpay.data.key)
        } else {
          toast.error(responseRazorpay.data.message || 'Could not initiate payment')
          setSubmitting(false)
        }
      }
    } catch (error) {
      console.log(error)
      toast.error(error?.message || 'Something went wrong')
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#6b1025] focus:ring-1 focus:ring-[#6b1025]/20 transition'
  const labelClass = 'block text-xs font-semibold text-gray-700 mb-1'

  return (
    <form
      onSubmit={onSubmitHandler}
      className='border-t pt-8 sm:pt-12 pb-20 min-h-[80vh] max-w-[1200px] mx-auto'
    >
      {/* Header */}
      <div className='mb-8'>
        <div className='text-2xl sm:text-3xl'>
          <Title text1='CHECKOUT' text2='DETAILS' />
        </div>
        <p className='text-xs sm:text-sm text-gray-500 mt-1'>
          Enter your delivery address and complete your order securely with free worldwide shipping.
        </p>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>

        {/* LEFT: DELIVERY INFORMATION */}
        <div className='lg:col-span-7 rounded-2xl border border-[#efe0d9] bg-[#fdfaf8] p-5 sm:p-7 space-y-4'>
          <h2 className='text-sm font-bold tracking-wider uppercase text-[#6b1025] pb-3 border-b border-[#efe0d9]'>
            1. Delivery Information
          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <label className={labelClass}>First Name *</label>
              <input
                required
                onChange={onChangeHandler}
                name='firstName'
                value={formData.firstName}
                className={inputClass}
                placeholder='Enter first name'
              />
            </div>
            <div>
              <label className={labelClass}>Last Name *</label>
              <input
                required
                onChange={onChangeHandler}
                name='lastName'
                value={formData.lastName}
                className={inputClass}
                placeholder='Enter last name'
              />
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                required
                type='email'
                onChange={onChangeHandler}
                name='email'
                value={formData.email}
                className={inputClass}
                placeholder='you@example.com'
              />
            </div>
            <div>
              <label className={labelClass}>Phone / WhatsApp *</label>
              <input
                required
                type='tel'
                onChange={onChangeHandler}
                name='phone'
                value={formData.phone}
                className={inputClass}
                placeholder='+91 98765 43210'
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Street Address / House No. *</label>
            <input
              required
              onChange={onChangeHandler}
              name='street'
              value={formData.street}
              className={inputClass}
              placeholder='House no., street, landmark, locality'
            />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <label className={labelClass}>City *</label>
              <input
                required
                onChange={onChangeHandler}
                name='city'
                value={formData.city}
                className={inputClass}
                placeholder='City'
              />
            </div>
            <div>
              <label className={labelClass}>State *</label>
              <input
                required
                onChange={onChangeHandler}
                name='state'
                value={formData.state}
                className={inputClass}
                placeholder='State'
              />
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <label className={labelClass}>PIN / Zip Code *</label>
              <input
                required
                onChange={onChangeHandler}
                name='zipcode'
                value={formData.zipcode}
                className={inputClass}
                placeholder='110039'
              />
            </div>
            <div>
              <label className={labelClass}>Country *</label>
              <input
                required
                onChange={onChangeHandler}
                name='country'
                value={formData.country}
                className={inputClass}
                placeholder='India'
              />
            </div>
          </div>
        </div>

        {/* RIGHT: ORDER SUMMARY & PAYMENT */}
        <div className='lg:col-span-5 space-y-6 lg:sticky lg:top-6'>

          {/* Order Items Preview */}
          <div className='rounded-2xl border border-[#efe0d9] bg-white p-5 sm:p-6 shadow-sm'>
            <h2 className='text-sm font-bold tracking-wider uppercase text-[#6b1025] pb-3 border-b border-gray-100'>
              2. Order Summary ({orderItems.length})
            </h2>

            {orderItems.length === 0 ? (
              <div className='py-6 text-center text-sm text-gray-500'>
                Your cart is empty.{' '}
                <button
                  type='button'
                  onClick={() => navigate('/collection')}
                  className='text-[#6b1025] font-semibold underline'
                >
                  Browse suits
                </button>
              </div>
            ) : (
              <div className='divide-y divide-gray-100 max-h-[260px] overflow-y-auto pr-1'>
                {orderItems.map((item, idx) => (
                  <div key={`${item.productId}-${item.size}-${idx}`} className='flex gap-3 py-3'>
                    <img
                      src={optimizeCloudinaryUrl(Array.isArray(item.image) ? item.image[0] : item.image, 160)}
                      alt={item.name}
                      className='w-14 h-18 object-cover object-top rounded-lg bg-gray-100 flex-shrink-0'
                    />
                    <div className='flex-1 min-w-0'>
                      <p className='text-sm font-medium text-gray-900 truncate'>
                        {item.name}
                      </p>
                      <p className='text-xs text-gray-500 mt-0.5'>
                        Qty: {item.quantity}
                        {item.size ? ` • ${item.size}` : ''}
                      </p>
                      {item.instruction && (
                        <p className='text-[11px] text-[#6b1025] mt-0.5 truncate'>
                          Note: {item.instruction}
                        </p>
                      )}
                    </div>
                    <p className='text-sm font-semibold text-gray-900 flex-shrink-0'>
                      {currency}{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className='mt-4 pt-4 border-t border-gray-100'>
              <CartTotal />
            </div>
          </div>

          {/* Payment Method & Submit */}
          <div className='rounded-2xl border border-[#efe0d9] bg-[#fdfaf8] p-5 sm:p-6'>
            <h2 className='text-sm font-bold tracking-wider uppercase text-[#6b1025] pb-3 border-b border-[#efe0d9]'>
              3. Payment Method
            </h2>

            <button
              type='button'
              onClick={() => setMethod('razorpay')}
              className={`mt-4 w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 bg-white transition ${
                method === 'razorpay'
                  ? 'border-[#6b1025] ring-1 ring-[#6b1025]/25'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className='flex items-center gap-3'>
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    method === 'razorpay' ? 'border-[#6b1025]' : 'border-gray-300'
                  }`}
                >
                  {method === 'razorpay' && (
                    <span className='w-2 h-2 rounded-full bg-[#6b1025]' />
                  )}
                </span>
                <img className='h-5 object-contain' src={assets.razorpay_logo} alt='Razorpay' />
              </div>
              <span className='text-[11px] text-gray-500 font-medium'>
                UPI / Cards / NetBanking
              </span>
            </button>

            <button
              type='submit'
              disabled={submitting || orderItems.length === 0}
              className='mt-5 w-full py-3.5 rounded-xl bg-[#141414] hover:bg-[#000000] disabled:bg-gray-400 text-[#e8c77b] disabled:text-white text-sm font-semibold tracking-wider uppercase transition shadow-md flex items-center justify-center gap-2'
            >
              {submitting ? (
                <>
                  <span className='w-4 h-4 rounded-full border-2 border-[#e8c77b]/30 border-t-[#e8c77b] animate-spin' />
                  Processing...
                </>
              ) : (
                `Place Order • ${currency}${totalAmount}`
              )}
            </button>

            <p className='mt-3 text-center text-[11px] text-gray-500'>
              100% secure online payment powered by Razorpay • Free shipping
            </p>
          </div>

        </div>

      </div>
    </form>
  )
}

export default PlaceOrder
