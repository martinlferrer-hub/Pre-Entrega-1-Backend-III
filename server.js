import mongoose from 'mongoose'
import app from './src/app.js'
import envConfig from './src/config/env.config.js'

const startServer = async () => {
  try {
    await mongoose.connect(envConfig.mongoUri)
    console.log('Conexión a MongoDB establecida.')

    app.listen(envConfig.port, () => {
      console.log(`ShipNow API escuchando en http://localhost:${envConfig.port}`)
      console.log(`Entorno: ${envConfig.nodeEnv}`)
    })
  } catch (error) {
    console.error('[STARTUP ERROR] No se pudo iniciar ShipNow:', error.message)
    process.exit(1)
  }
}

startServer()
