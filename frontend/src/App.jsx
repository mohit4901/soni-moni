import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import GalleryPage from './pages/Gallery'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import WhatsAppFloat from './components/WhatsAppFloat'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'

const PageWrapper = ({ children }) => (
  <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>{children}</div>
)

const App = () => {
  return (
    <div className='w-full overflow-x-hidden'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<PageWrapper><Collection /></PageWrapper>} />
        <Route path='/gallery' element={<PageWrapper><GalleryPage /></PageWrapper>} />
        <Route path='/about' element={<PageWrapper><About /></PageWrapper>} />
        <Route path='/contact' element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path='/product/:productId' element={<PageWrapper><Product /></PageWrapper>} />
        <Route path='/cart' element={<PageWrapper><Cart /></PageWrapper>} />
        <Route path='/login' element={<PageWrapper><Login /></PageWrapper>} />
        <Route path='/place-order' element={<PageWrapper><PlaceOrder /></PageWrapper>} />
        <Route path='/orders' element={<PageWrapper><Orders /></PageWrapper>} />
        <Route path='/verify' element={<PageWrapper><Verify /></PageWrapper>} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
