import mongoose from 'mongoose'
import { AppError } from './app-error.js'

export const validateObjectId = (id, resourceName = 'Recurso') => {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError(`${resourceName}: identificador inválido.`, 400)
  }
}
