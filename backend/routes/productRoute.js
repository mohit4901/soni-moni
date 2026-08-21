import express from 'express'
import {
  listProducts,
  addProduct,
  updateProduct,
  removeProduct,
  singleProduct
} from '../controllers/productController.js'
import upload from '../middleware/multer.js'
import adminAuth from '../middleware/adminAuth.js'

const productRouter = express.Router()

// ✅ ADD PRODUCT
productRouter.post(
  '/add',
  adminAuth,
  upload.array('images', 4),
  addProduct
)

// ✅ UPDATE PRODUCT
productRouter.post(
  '/update',
  adminAuth,
  upload.array('images', 4),
  updateProduct
)

productRouter.post('/remove', adminAuth, removeProduct)
productRouter.post('/single', singleProduct)
productRouter.get('/list', listProducts)

export default productRouter
