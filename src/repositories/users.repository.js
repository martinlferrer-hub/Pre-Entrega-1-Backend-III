import User from '../models/User.js'

/** Centraliza el acceso a usuarios y nunca devuelve el campo password. */
class UsersRepository {
  async getAll() {
    return User.find()
      .select('firstName lastName email role isAvailable createdAt updatedAt')
      .sort({ lastName: 1, firstName: 1 })
      .lean()
  }

  async getById(id) {
    return User.findById(id)
      .select('firstName lastName email role isAvailable createdAt updatedAt')
      .lean()
  }

  async create(data) {
    const user = await User.create(data)
    const safeUser = user.toObject()
    delete safeUser.password
    return safeUser
  }

  async updateById(id, data) {
    return User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
      select: 'firstName lastName email role isAvailable createdAt updatedAt'
    }).lean()
  }

  async deleteById(id) {
    return User.findByIdAndDelete(id)
      .select('firstName lastName email role isAvailable')
      .lean()
  }

  async existsByEmail(email) {
    return User.exists({ email: email.toLowerCase().trim() })
  }
}

export default new UsersRepository()
