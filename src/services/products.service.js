import productsRepository from '../repositories/products.repository.js'
import { PRODUCT_STATUS } from '../constants/index.js'
import { AppError } from '../utils/app-error.js'
import { validateObjectId } from '../utils/validate-object-id.js'

class ProductsService {
  async getProducts(filters = {}) {
    const { status, onlyAvailable = false } = filters
    if (status && !Object.values(PRODUCT_STATUS).includes(status)) {
      throw new AppError('El estado del producto no es válido.', 400)
    }
    return productsRepository.getAll({ status, onlyAvailable })
  }

  async getProductById(id) {
    validateObjectId(id, 'Producto')
    const product = await productsRepository.getById(id)
    if (!product) throw new AppError('Producto no encontrado.', 404)
    return product
  }

  async createProduct(input) {
    const name = typeof input.name === 'string' ? input.name.trim() : ''
    const price = Number(input.price)
    const stock = Number(input.stock)

    if (!name) throw new AppError('El nombre del producto es obligatorio.', 400)
    if (input.price === undefined || !Number.isFinite(price) || price < 0) {
      throw new AppError('El precio debe ser un número mayor o igual a cero.', 400)
    }
    if (input.stock === undefined || !Number.isInteger(stock) || stock < 0) {
      throw new AppError('El stock debe ser un entero mayor o igual a cero.', 400)
    }

    const status = stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK
    return productsRepository.create({ name, price, stock, status })
  }

  async updateProduct(id, input) {
    validateObjectId(id, 'Producto')
    const data = {}

    if (input.name !== undefined) {
      if (typeof input.name !== 'string' || !input.name.trim()) {
        throw new AppError('El nombre no puede estar vacío.', 400)
      }
      data.name = input.name.trim()
    }
    if (input.price !== undefined) {
      const price = Number(input.price)
      if (!Number.isFinite(price) || price < 0) throw new AppError('El precio no es válido.', 400)
      data.price = price
    }
    if (input.stock !== undefined) {
      const stock = Number(input.stock)
      if (!Number.isInteger(stock) || stock < 0) throw new AppError('El stock debe ser un entero no negativo.', 400)
      data.stock = stock
    }

    // El estado se deriva del stock; no se acepta que el cliente lo fuerce.
    if (data.stock !== undefined) {
      data.status = data.stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK
    }
    if (Object.keys(data).length === 0) throw new AppError('No hay campos válidos para actualizar.', 400)

    const product = await productsRepository.updateById(id, data)
    if (!product) throw new AppError('Producto no encontrado.', 404)
    return product
  }
}

export default new ProductsService()
