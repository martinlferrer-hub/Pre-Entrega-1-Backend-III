import usersRepository from '../repositories/users.repository.js'
import { USER_ROLES } from '../constants/index.js'
import { AppError } from '../utils/app-error.js'
import { validateObjectId } from '../utils/validate-object-id.js'

class UsersService {
  async getUsers() {
    return usersRepository.getAll()
  }

  async getUserById(id) {
    validateObjectId(id, 'Usuario')
    const user = await usersRepository.getById(id)
    if (!user) throw new AppError('Usuario no encontrado.', 404)
    return user
  }

  async createUser(input) {
    const firstName = typeof input.firstName === 'string' ? input.firstName.trim() : ''
    const lastName = typeof input.lastName === 'string' ? input.lastName.trim() : ''
    const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : ''
    const password = typeof input.password === 'string' ? input.password : ''
    const role = input.role ?? USER_ROLES.USER

    if (!firstName || !lastName || !email || !password) {
      throw new AppError('firstName, lastName, email y password son obligatorios.', 400)
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new AppError('El email no tiene un formato válido.', 400)
    }
    if (!Object.values(USER_ROLES).includes(role)) {
      throw new AppError('El rol debe ser ADMIN o USER.', 400)
    }
    if (await usersRepository.existsByEmail(email)) {
      throw new AppError('Ya existe un usuario registrado con ese email.', 409)
    }

    return usersRepository.create({ firstName, lastName, email, password, role })
  }

  async updateUser(id, input) {
    validateObjectId(id, 'Usuario')
    const allowedFields = ['firstName', 'lastName', 'email', 'role', 'isAvailable']
    const data = {}
    for (const field of allowedFields) {
      if (input[field] !== undefined) data[field] = input[field]
    }
    if (Object.keys(data).length === 0) throw new AppError('No hay campos válidos para actualizar.', 400)
    if (data.role && !Object.values(USER_ROLES).includes(data.role)) {
      throw new AppError('El rol debe ser ADMIN o USER.', 400)
    }
    if (data.email) data.email = String(data.email).trim().toLowerCase()

    const user = await usersRepository.updateById(id, data)
    if (!user) throw new AppError('Usuario no encontrado.', 404)
    return user
  }

  async deleteUser(id) {
    validateObjectId(id, 'Usuario')
    const user = await usersRepository.deleteById(id)
    if (!user) throw new AppError('Usuario no encontrado.', 404)
    return user
  }
}

export default new UsersService()
