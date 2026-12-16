import productsService from '../services/products.service.js'

export const getProducts = async (req, res, next) => {
  try {
    const products = await productsService.getProducts({
      status: req.query.status,
      onlyAvailable: req.query.onlyAvailable === 'true'
    })
    res.status(200).json({ status: 'success', data: products })
  } catch (error) { next(error) }
}

export const getProductById = async (req, res, next) => {
  try {
    const product = await productsService.getProductById(req.params.id)
    res.status(200).json({ status: 'success', data: product })
  } catch (error) { next(error) }
}

export const createProduct = async (req, res, next) => {
  try {
    const product = await productsService.createProduct(req.body)
    res.status(201).json({ status: 'success', data: product })
  } catch (error) { next(error) }
}

export const updateProduct = async (req, res, next) => {
  try {
    const product = await productsService.updateProduct(req.params.id, req.body)
    res.status(200).json({ status: 'success', data: product })
  } catch (error) { next(error) }
}
