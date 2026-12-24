import React, { useState } from 'react'
import { assets } from '../assets/assets'
import Title from './Title'
import { WHATSAPP_NUMBER, WhatsAppIcon } from './WhatsAppFloat'

const ContactPreview = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = [
      'Hello Moni Soni Royal Collection! New inquiry from website:',
      name ? `Name: ${name}` : null,
      email ? `Email: ${email}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean).join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section className="w-full py-14 sm:py-20 bg-white">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Title */}
        <div className="text-center mb-10 sm:mb-12">
          <Title text1="CONTACT" text2="US" />
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            Visit our showroom in Bawana, Delhi or send us a message directly
          </p>
        </div>

        {/* 2-Column Layout: Map + Details/Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">

          {/* LEFT: Full-width Map */}
          <div className="flex flex-col gap-3">
            <div className="relative w-full h-[340px] sm:h-[400px] lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#efe0d9] shadow-sm bg-gray-100">
              <iframe
                title="Moni Soni Royal Collection Location"
                src="https://www.google.com/maps?q=Moni%20Soni%20Royal%20Collection%20Auchandi%20Road%20Bawana%20Delhi%20110039&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, width: '100%', height: '100%' }}
                className="absolute inset-0 w-full h-full"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Moni+Soni+Royal+Collection+Auchandi+Road+Bawana+Delhi+110039"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#6b1025] hover:underline self-start"
            >
              Get Directions on Google Maps →
            </a>
          </div>

          {/* RIGHT: Showroom Info + Inquiry Form */}
          <div className="flex flex-col gap-6 rounded-2xl border border-[#efe0d9] bg-[#fdfaf8] p-5 sm:p-8">

            {/* Contact Info Rows */}
            <div className="divide-y divide-[#efe0d9] text-sm text-gray-700">
              <div className="flex items-center gap-3.5 pb-4">
                <img src={assets.contact_icon_phone} alt="" className="w-5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Phone / WhatsApp</p>
                  <a href="tel:+919540892828" className="font-medium text-gray-900 hover:text-[#6b1025]">
                    +91 95408 92828
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 py-4">
                <img src={assets.contact_icon_email} alt="" className="w-5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Email</p>
                  <a href="mailto:support@sonimonicoll.com" className="font-medium text-gray-900 hover:text-[#6b1025] break-all">
                    support@sonimonicoll.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <img src={assets.contact_icon_location} alt="" className="w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Showroom</p>
                  <p className="text-gray-800 leading-6">
                    Moni Soni Royal Collection, Auchandi Road, Opposite Post Office Wali Gali, Bawana, Delhi – 110039
                  </p>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <form onSubmit={handleSubmit} className="pt-4 border-t border-[#efe0d9] flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#6b1025] transition"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#6b1025] transition"
                />
              </div>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your query about any suit, size, or order..."
                rows="3"
                required
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#6b1025] transition resize-none"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#6b1025] hover:bg-[#4e0b1b] text-white text-sm font-semibold tracking-wide transition shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Send Message on WhatsApp
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  )
}

export default ContactPreview
