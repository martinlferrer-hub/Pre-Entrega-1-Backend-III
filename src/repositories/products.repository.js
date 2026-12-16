import Product from '../models/Product.js'
import { PRODUCT_STATUS } from '../constants/index.js'

/** Encapsula las consultas de productos y define proyección/orden por defecto. */
class ProductsRepository {
  async getAll({ status, onlyAvailable = false } = {}) {
    const filters = {}

    if (status) filters.status = status
    if (onlyAvailable) filters.status = PRODUCT_STATUS.AVAILABLE

    return Product.find(filters)
      .select('name price stock status createdAt updatedAt')
      .sort({ name: 1 })
      .lean()
  }

  async getById(id) {
    return Product.findById(id)
      .select('name price stock status createdAt updatedAt')
      .lean()
  }

  async create(data) {
    const product = await Product.create(data)
    return product.toObject()
  }

  async updateById(id, data) {
    return Product.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
      select: 'name price stock status createdAt updatedAt'
    }).lean()
  }
}

export default new ProductsRepository()
