import Hero from '../components/Hero'
import Categories from '../components/Categories'
import LatestCollection from '../components/LatestCollection'
import AboutSection from '../components/AboutSection'
import Gallery from '../components/Gallery'
import Videos from '../components/Videos'
import ContactPreview from '../components/ContactPreview'
import MobileImage from '../components/Image'





const Home = () => {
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
