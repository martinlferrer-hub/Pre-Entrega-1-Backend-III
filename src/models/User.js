import mongoose from 'mongoose'
import { USER_ROLES } from '../constants/index.js'

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true, required: [true, 'El nombre es obligatorio.'] },
    lastName: { type: String, trim: true, required: [true, 'El apellido es obligatorio.'] },
    email: {
      type: String,
      required: [true, 'El email es obligatorio.'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'El email no tiene un formato válido.']
    },
    // Se excluye de las consultas por defecto. Esta pre-entrega no implementa autenticación.
    password: { type: String, required: [true, 'La contraseña es obligatoria.'], select: false },
    role: { type: String, enum: Object.values(USER_ROLES), default: USER_ROLES.USER, required: true },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true, versionKey: false }
)

const User = mongoose.model('User', userSchema)
export default User
