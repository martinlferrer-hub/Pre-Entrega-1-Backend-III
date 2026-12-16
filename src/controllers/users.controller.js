import usersService from '../services/users.service.js'

export const getUsers = async (req, res, next) => {
  try {
    const users = await usersService.getUsers()
    res.status(200).json({ status: 'success', data: users })
  } catch (error) { next(error) }
}

export const getUserById = async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.params.id)
    res.status(200).json({ status: 'success', data: user })
  } catch (error) { next(error) }
}

export const createUser = async (req, res, next) => {
  try {
    const user = await usersService.createUser(req.body)
    res.status(201).json({ status: 'success', data: user })
  } catch (error) { next(error) }
}

export const updateUser = async (req, res, next) => {
  try {
    const user = await usersService.updateUser(req.params.id, req.body)
    res.status(200).json({ status: 'success', data: user })
  } catch (error) { next(error) }
}

export const deleteUser = async (req, res, next) => {
  try {
    await usersService.deleteUser(req.params.id)
    res.status(200).json({ status: 'success', message: 'Usuario eliminado.' })
  } catch (error) { next(error) }
}
