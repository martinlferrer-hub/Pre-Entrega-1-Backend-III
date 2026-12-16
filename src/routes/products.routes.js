import { Router } from 'express'
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct
} from '../controllers/products.controller.js'

const router = Router()

router.get('/', getProducts)
router.get('/:id', getProductById)
router.post('/', createProduct)
router.patch('/:id', updateProduct)
router.put('/:id', updateProduct)

export default router
