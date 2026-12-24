import React from 'react'

export const WHATSAPP_NUMBER = '919289892828'

export const WhatsAppIcon = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox='0 0 32 32'
    fill='currentColor'
    className={className}
    aria-hidden='true'
  >
    <path d='M16.002 2.667c-7.364 0-13.335 5.97-13.335 13.333 0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.827-1.789a13.28 13.28 0 0 0 6.508 1.69h.005c7.362 0 13.333-5.972 13.333-13.335 0-3.562-1.387-6.912-3.906-9.43a13.255 13.255 0 0 0-9.432-3.802zm0 24.307h-.004a11.06 11.06 0 0 1-5.637-1.544l-.404-.24-4.051 1.062 1.082-3.949-.263-.419a11.045 11.045 0 0 1-1.697-5.884c0-6.112 4.972-11.083 11.088-11.083 2.96 0 5.743 1.154 7.836 3.249a11.013 11.013 0 0 1 3.243 7.838c-.002 6.113-4.974 11.07-11.094 11.07zm6.079-8.301c-.333-.167-1.971-.973-2.276-1.084-.306-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.99-.884-1.659-1.975-1.853-2.308-.195-.333-.021-.513.146-.679.15-.15.333-.389.5-.583.167-.195.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.573l-.639-.011c-.222 0-.583.083-.889.417-.306.333-1.167 1.139-1.167 2.778 0 1.639 1.194 3.223 1.361 3.445.167.222 2.35 3.589 5.694 5.033.796.344 1.417.549 1.901.703.799.254 1.526.218 2.1.132.64-.096 1.971-.806 2.249-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389z' />
  </svg>
)

const WhatsAppFloat = () => {
  const defaultMessage = encodeURIComponent(
    'Hello Moni Soni Royal Collection! I have a query regarding your suits.'
  )
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMessage}`

  return (
    <a
      href={whatsappUrl}
      target='_blank'
      rel='noopener noreferrer'
      aria-label='Query on WhatsApp'
      title='Chat with us on WhatsApp'
      className='fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 px-3.5 py-3.5 sm:px-4 sm:py-3.5'
    >
      <WhatsAppIcon className='w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0' />
      <span className='hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[160px] transition-all duration-300 text-sm font-medium pr-0 group-hover:pr-1'>
        WhatsApp Query
      </span>
    </a>
  )
}

export default WhatsAppFloat
