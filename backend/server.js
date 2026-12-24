import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'

import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'
import productModel from './models/productModel.js'

// ---------------- APP CONFIG ----------------
const app = express()
const port = process.env.PORT || 4000

// ---------------- DB & CLOUD ----------------
connectDB()
connectCloudinary()

// ---------------- MIDDLEWARES ----------------
app.disable('x-powered-by')
app.use(express.json({ limit: '1mb' }))

// ✅ SIMPLE + WORKING CORS (PRODUCTION SAFE)
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174',

     'https://soni-moni-admin-blush.vercel.app',
      'https://soni-moni-theta.vercel.app',
      'https://soni-moni.vercel.app',
      'https://soni-moni-admin.vercel.app',
      'https://soni-moni-frontend.vercel.app',

      // 🔥 LIVE DOMAIN (VERY IMPORTANT)
      'https://monisoniroyalcollection.in',
      'https://www.monisoniroyalcollection.in'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'token'],
    credentials: true
  })
)

// ✅ LIGHTWEIGHT IN-MEMORY RATE LIMITER (protects Render free tier from bot/spam floods)
const rateBuckets = new Map()
const RATE_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX = 120
app.use((req, res, next) => {
  if (req.path === '/health') return next()
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown'
  const now = Date.now()
  const bucket = rateBuckets.get(ip)
  if (!bucket || now - bucket.start > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { start: now, count: 1 })
    return next()
  }
  bucket.count += 1
  if (bucket.count > RATE_LIMIT_MAX) {
    return res.status(429).json({ success: false, message: 'Too many requests, please slow down.' })
  }
  next()
})
setInterval(() => {
  const now = Date.now()
  for (const [ip, b] of rateBuckets.entries()) {
    if (now - b.start > RATE_WINDOW_MS) rateBuckets.delete(ip)
  }
}, 5 * 60 * 1000).unref()

// ✅ HEALTH ROUTE (Render warmup)
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// ✅ DYNAMIC SITEMAP (auto-indexes all products on Google)
let sitemapCache = { xml: '', timestamp: 0 }
app.get('/sitemap.xml', async (req, res) => {
  try {
    const now = Date.now()
    res.set('Content-Type', 'application/xml')
    res.set('Cache-Control', 'public, max-age=3600, s-maxage=86400')
    if (sitemapCache.xml && now - sitemapCache.timestamp < 60 * 60 * 1000) {
      return res.send(sitemapCache.xml)
    }
    const base = 'https://monisoniroyalcollection.in'
    const staticRoutes = ['', '/collection', '/gallery', '/about', '/contact']
    const items = await productModel.find({}, '_id date').sort({ date: -1 }).lean()
    const urls = [
      ...staticRoutes.map(
        (r) => `  <url><loc>${base}${r || '/'}</loc><changefreq>daily</changefreq><priority>${r === '' ? '1.0' : '0.8'}</priority></url>`
      ),
      ...items.map(
        (p) => `  <url><loc>${base}/product/${p._id}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`
      ),
    ]
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`
    sitemapCache = { xml, timestamp: now }
    res.send(xml)
  } catch (error) {
    console.error('SITEMAP ERROR:', error)
    res.status(500).send('')
  }
})

// ✅ PREFLIGHT (MUST)
app.options('*', cors())

// ---------------- API ROUTES ----------------
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

// ---------------- TEST ROUTE ----------------
app.get('/', (req, res) => {
  res.send('API Working 🚀')
})

// ---------------- START SERVER ----------------
app.listen(port, () => {
  console.log('Server started on PORT : ' + port)
})



