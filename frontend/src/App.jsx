import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import WhatsAppFloat from './components/WhatsAppFloat'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Route-level code splitting for faster initial load on Vercel
const Collection = lazy(() => import('./pages/Collection'))
const About = lazy(() => import('./pages/About'))
const GalleryPage = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const Product = lazy(() => import('./pages/Product'))
const Cart = lazy(() => import('./pages/Cart'))
const Login = lazy(() => import('./pages/Login'))
const PlaceOrder = lazy(() => import('./pages/PlaceOrder'))
const Orders = lazy(() => import('./pages/Orders'))
const Verify = lazy(() => import('./pages/Verify'))

const PageWrapper = ({ children }) => (
  <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>{children}</div>
)

const PageLoader = () => (
  <div className='min-h-[50vh] flex items-center justify-center'>
    <div className='w-8 h-8 rounded-full border-2 border-[#6b1025]/25 border-t-[#6b1025] animate-spin' />
  </div>
)

const App = () => {
  return (
    <div className='w-full overflow-x-hidden'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Suspense fallback={<PageLoader />}>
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
      </Suspense>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
