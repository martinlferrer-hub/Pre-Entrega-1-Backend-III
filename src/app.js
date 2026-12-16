import express from 'express'
import productsRouter from './routes/products.routes.js'
import usersRouter from './routes/users.routes.js'
import envConfig from './config/env.config.js'

const app = express()

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'ShipNow API is running.' })
})

app.use('/api/products', productsRouter)
app.use('/api/users', usersRouter)

app.use((req, res) => {
  res.status(404).json({ status: 'fail', message: `Ruta no encontrada: ${req.method} ${req.originalUrl}` })
})

// Middleware centralizado de errores de Express.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)

  let statusCode = error.statusCode || 500
  let message = error.message || 'Error interno del servidor.'

  if (error.code === 11000) {
    statusCode = 409
    message = 'Ya existe un registro con uno de los datos únicos enviados.'
  } else if (error.name === 'ValidationError' || error.name === 'CastError') {
    statusCode = 400
    message = error.message
  }

  if (envConfig.nodeEnv !== 'production') {
    console.error(error)
  }

  res.status(statusCode).json({ status: 'error', message })
})

export default app
