import { useEffect } from 'react'
import Hero from '../components/Hero'
import { updatePageSEO } from '../utils/seo'
import Categories from '../components/Categories'
import LatestCollection from '../components/LatestCollection'
import AboutSection from '../components/AboutSection'
import Gallery from '../components/Gallery'
import Videos from '../components/Videos'
import ContactPreview from '../components/ContactPreview'
import MobileImage from '../components/Image'





const Home = () => {
  useEffect(() => {
    updatePageSEO({
      title: 'Indian Ethnic Suits, Bridal & Festive Boutique',
      description: 'Shop handpicked silk, organza, georgette, cotton & linen suits at Moni Soni Royal Collection (Since 2013, Bawana, Delhi). Free worldwide shipping (₹0 delivery).',
      path: '/',
    })
  }, [])

  return (
    <div className="w-full overflow-hidden">

      {/* Shop by Category / Fabric Quick Strip */}
      <Categories />

      {/* Hero Section */}
      <Hero />

      {/* Products */}
      <LatestCollection />


      <MobileImage/>

      {/* About Us */}
      <AboutSection />

      {/* Gallery */}
      <Gallery />

      {/* Videos */}


      {/* Testimonials */}
    

      {/* Contact Preview */}
      <ContactPreview />

      

    </div>
  )
}

export default Home
