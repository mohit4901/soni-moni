import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import { WHATSAPP_NUMBER, WhatsAppIcon } from '../components/WhatsAppFloat'
import { updatePageSEO } from '../utils/seo'

const faqs = [
  {
    q: 'Is shipping really free?',
    a: 'Yes! We offer FREE shipping (₹0 delivery charge) on all orders across India and we ship worldwide.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Orders are carefully packed and processed within 5–7 business days. Exact delivery timelines depend on your location and courier availability.',
  },
  {
    q: 'How can I ask about a suit’s size, fabric, or colour?',
    a: 'Every suit page has a "QUERY ON WHATSAPP" button that sends us that exact suit’s title directly. You can also message us anytime on WhatsApp at +91 95408 92828.',
  },
  {
    q: 'Do you have an offline showroom I can visit?',
    a: 'Yes! Visit our flagship showroom at Moni Soni Royal Collection, Auchandi Road, Opposite Post Office Wali Gali, Bawana, Delhi – 110039.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept secure online payments via UPI, Debit/Credit Cards, and Net Banking through Razorpay. Cash on Delivery is currently not available.',
  },
  {
    q: 'Do you ship worldwide?',
    a: 'Yes, we ship worldwide! For international delivery timelines and assistance, simply reach out to us on WhatsApp at +91 95408 92828.',
  },
  {
    q: 'How should I care for embroidered & silk suits?',
    a: 'We recommend dry cleaning for all silk, organza, and hand-embroidered suits to preserve their sheen and delicate detailing. Iron gently on the reverse side.',
  },
  {
    q: 'What is your return and exchange policy?',
    a: 'We offer an easy return and exchange policy within 7 days of delivery for unused, unwashed items in their original condition and packaging.',
  },
]

const About = () => {
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    updatePageSEO({
      title: 'About Us & FAQs',
      description: 'Learn about Moni Soni Royal Collection — trusted ethnic wear showroom in Bawana, Delhi since 2013 with free worldwide shipping.',
      path: '/about',
    })
  }, [])

  const handleWhatsApp = () => {
    const msg = encodeURIComponent('Hello Moni Soni Royal Collection! I have a question.')
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="border-t pt-8 pb-16">

      {/* ───── ABOUT HEADER ───── */}
      <div className="text-2xl sm:text-3xl text-center mb-10">
        <Title text1="ABOUT" text2="US" />
        <p className="mt-2 text-xs sm:text-sm text-gray-500">
          Timeless Indian ethnic wear crafted with trust since 2013
        </p>
      </div>

      {/* ───── STORY HERO SPLIT ───── */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 sm:mb-20">
        <div className="relative rounded-3xl overflow-hidden shadow-xl bg-[#f7f3f0]">
          <img
            className="w-full h-[320px] sm:h-[400px] object-cover object-right"
            src={assets.hero_banner_3}
            alt="Moni Soni Royal Collection Showroom"
          />
          <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-[#6b1025]/90 text-[#f9c2d1] text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            Since 2013 • Bawana, Delhi
          </div>
        </div>

        <div className="flex flex-col gap-4 text-sm sm:text-[15px] text-gray-600 leading-7">
          <p className="text-xs font-bold uppercase tracking-widest text-[#b64400]">
            Our Heritage & Story
          </p>
          <h2 className="prata-regular text-2xl sm:text-3xl text-gray-900 leading-snug">
            Bringing Years of Offline Showroom Trust to Your Doorstep
          </h2>
          <p>
            <b className="text-[#6b1025]">Moni Soni Royal Collection</b> is a trusted
            destination for elegant Indian ethnic suits — from everyday mul-mul cottons
            and office wear to festive organzas and royal bridal ensembles.
          </p>
          <p>
            Founded in Bawana, Delhi in 2013, we have earned loyal repeat customers through
            honest pricing, rich fabrics, and carefully curated designs. Now we bring our
            offline legacy online with <b className="text-gray-900">free worldwide shipping</b>.
          </p>

          {/* Mini Stats */}
          <div className="grid grid-cols-3 gap-3 mt-3 pt-5 border-t border-[#f2d6c9]">
            <div>
              <p className="prata-regular text-2xl text-[#6b1025]">2013</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Established</p>
            </div>
            <div>
              <p className="prata-regular text-2xl text-[#6b1025]">100%</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Original Suits</p>
            </div>
            <div>
              <p className="prata-regular text-2xl text-[#6b1025]">₹0</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Free Shipping</p>
            </div>
          </div>
        </div>
      </div>

      {/* ───── WHY CHOOSE US ───── */}
      <div className="max-w-[1200px] mx-auto mb-16 sm:mb-20">
        <div className="text-xl sm:text-2xl text-center mb-8 sm:mb-10">
          <Title text1="WHY" text2="CHOOSE US" />
        </div>

        <div className="border-y border-[#e6d2c9] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e6d2c9]">
          {[
            {
              num: '01',
              title: 'Pure Fabrics & Finishing',
              desc: 'Silk, organza, georgette, cotton and linen suits checked by hand for embroidery, weave and comfort.',
            },
            {
              num: '02',
              title: 'Showroom Since 2013',
              desc: 'A family-run store in Bawana, Delhi trusted by generations of repeat customers for honest pricing.',
            },
            {
              num: '03',
              title: 'Free Worldwide Delivery',
              desc: 'Zero shipping charges on every order, packed safely and supported directly by our team on WhatsApp.',
            },
          ].map((item) => (
            <div key={item.num} className="py-8 px-5 sm:px-8 text-center md:text-left">
              <p className="prata-regular text-3xl text-[#b64400]/70 mb-3">{item.num}</p>
              <h3 className="text-base font-semibold tracking-wide text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-6">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ───── INTERACTIVE FAQ SECTION ───── */}
      <div id="faqs" className="max-w-[900px] mx-auto mb-16 sm:mb-20">
        <div className="text-xl sm:text-2xl text-center mb-8">
          <Title text1="FREQUENTLY ASKED" text2="QUESTIONS" />
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            Quick answers about shipping, showroom visits, payments & care
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#6b1025] bg-[#fff8f6] shadow-sm'
                    : 'border-gray-200 bg-white hover:border-[#d8b4ad]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                >
                  <span className={`text-sm sm:text-[15px] font-semibold ${isOpen ? 'text-[#6b1025]' : 'text-gray-900'}`}>
                    {item.q}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-base font-bold transition ${
                      isOpen ? 'bg-[#6b1025] text-[#f9c2d1]' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-gray-600 leading-6">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ───── POLICIES ───── */}
      <div className="max-w-[1200px] mx-auto mb-16">
        <div className="text-xl sm:text-2xl text-center mb-8">
          <Title text1="OUR" text2="POLICIES" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-gray-600">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">Shipping Policy</h3>
            <p className="leading-6">
              Free shipping (₹0) on all orders. Orders are processed within 5–7 business
              days; international timelines vary by destination.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">Privacy Policy</h3>
            <p className="leading-6">
              Your personal information is kept strictly secure and is never shared with
              third parties except for order fulfilment.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">Terms & Returns</h3>
            <p className="leading-6">
              Easy return/exchange within 7 days for unused items in original packaging.
              Using our site implies acceptance of these terms.
            </p>
          </div>
        </div>
      </div>

      {/* ───── VISIT STORE & WHATSAPP CTA ───── */}
      <div className="max-w-[1000px] mx-auto rounded-3xl bg-[#6b1025] text-[#f9c2d1] p-7 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#f48fb1]">
            Visit Our Showroom
          </p>
          <h3 className="prata-regular text-2xl sm:text-3xl text-white mt-1">
            Moni Soni Royal Collection
          </h3>
          <p className="mt-2 text-sm text-[#f9c2d1]/90 leading-6">
            Auchandi Road, Opposite Post Office Wali Gali, Bawana, Delhi – 110039
          </p>
          <p className="mt-1 text-sm text-white/90">
            ✉ support@sonimonicoll.com &nbsp;|&nbsp; 📞 +91 95408 92828
          </p>
        </div>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="flex-shrink-0 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold shadow-lg transition"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Chat on WhatsApp
        </button>
      </div>

    </div>
  )
}

export default About
