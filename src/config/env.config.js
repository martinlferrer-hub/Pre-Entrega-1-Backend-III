import dotenv from 'dotenv'

dotenv.config()

const requiredVariables = ['PORT', 'MONGODB_URI', 'NODE_ENV']
const missingVariables = requiredVariables.filter((key) => {
  return typeof process.env[key] !== 'string' || process.env[key].trim() === ''
})

if (missingVariables.length > 0) {
  throw new Error(
    `[CONFIG ERROR] Faltan variables de entorno obligatorias: ${missingVariables.join(', ')}. ` +
    'Revisá tu archivo .env tomando como referencia .env.example.'
  )
}

const port = Number(process.env.PORT)
if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error('[CONFIG ERROR] PORT debe ser un número entero entre 1 y 65535.')
}

const allowedEnvironments = ['development', 'production', 'test']
if (!allowedEnvironments.includes(process.env.NODE_ENV)) {
  throw new Error(
    `[CONFIG ERROR] NODE_ENV debe ser uno de estos valores: ${allowedEnvironments.join(', ')}.`
  )
}

const envConfig = Object.freeze({
  port,
  mongoUri: process.env.MONGODB_URI,
  nodeEnv: process.env.NODE_ENV
})

export default envConfig
