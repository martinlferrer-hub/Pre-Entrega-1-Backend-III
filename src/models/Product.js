import mongoose from 'mongoose'
import { PRODUCT_STATUS } from '../constants/index.js'

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre del producto es obligatorio.'],
      trim: true,
      maxlength: [120, 'El nombre no puede superar los 120 caracteres.']
    },
    price: {
      type: Number,
      required: [true, 'El precio es obligatorio.'],
      min: [0, 'El precio no puede ser negativo.']
    },
    stock: {
      type: Number,
      required: [true, 'El stock es obligatorio.'],
      min: [0, 'El stock no puede ser negativo.'],
      validate: { validator: Number.isInteger, message: 'El stock debe ser un número entero.' }
    },
    status: {
      type: String,
      enum: Object.values(PRODUCT_STATUS),
      required: true,
      default: PRODUCT_STATUS.OUT_OF_STOCK
    }
  },
  { timestamps: true, versionKey: false }
)

const Product = mongoose.model('Product', productSchema)
export default Product
