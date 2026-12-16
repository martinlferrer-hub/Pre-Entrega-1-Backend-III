# ShipNow API — Pre-entrega Módulo 1

API inicial de ShipNow construida desde cero con arquitectura de tres capas: **Controller → Service → Repository**. El alcance de esta pre-entrega comprende las entidades **Products** y **Users**.

## Requisitos

- Node.js 20 o superior.
- MongoDB local o una instancia accesible mediante URI.

## Instalación y ejecución

1. Clonar el repositorio.
2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Crear el archivo `.env` copiando `.env.example` y completar los valores:

   ```bash
   cp .env.example .env
   ```

   En Windows PowerShell se puede utilizar `Copy-Item .env.example .env`.

4. Iniciar MongoDB.
5. Ejecutar en desarrollo:

   ```bash
   npm run dev
   ```

   O iniciar normalmente:

   ```bash
   npm start
   ```

La API estará disponible en `http://localhost:8080` (si se conserva el puerto del ejemplo). `GET /api/health` permite comprobar que el servidor responde.

## Variables de entorno

| Variable | Obligatoria | Descripción |
|---|---|---|
| `PORT` | Sí | Puerto HTTP (entero entre 1 y 65535). |
| `MONGODB_URI` | Sí | URI de conexión a MongoDB. |
| `NODE_ENV` | Sí | `development`, `production` o `test`. |

La validación está centralizada en `src/config/env.config.js`. Si falta una variable o tiene un valor inválido, la aplicación lanza un error descriptivo y no inicia. El archivo `.env` está excluido de Git; solo se versiona `.env.example`.

## Arquitectura y responsabilidades

- **Routes:** conectan cada endpoint con el método correspondiente del Controller. No contienen consultas ni reglas de negocio.
- **Controllers:** reciben `req`, llaman al Service y construyen la respuesta HTTP. No importan Mongoose ni modelos.
- **Services:** concentran validaciones y reglas de negocio. Por ejemplo, determinan el estado de un producto a partir del stock y validan los roles permitidos.
- **Repositories:** único lugar de esta arquitectura que importa modelos Mongoose y conoce las consultas a MongoDB. Encapsulan filtros, proyecciones y ordenamientos por defecto.
- **Models:** definen esquemas y validaciones de persistencia.
- **Config / Constants:** centralizan la configuración validada y los valores inmutables del dominio.

La separación evita que el Controller conozca cómo se persisten los datos. El Service puede cambiar reglas de negocio sin modificar las consultas, y el Repository puede cambiar detalles de acceso a datos sin afectar las respuestas HTTP.

## Endpoints

### Productos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/products` | Listar productos. Admite `?status=AVAILABLE` o `?onlyAvailable=true`. |
| GET | `/api/products/:id` | Obtener un producto. |
| POST | `/api/products` | Crear un producto. |
| PATCH | `/api/products/:id` | Actualizar nombre, precio o stock. El estado se recalcula desde el stock. |

Ejemplo de creación:

```json
{
  "name": "Caja mediana",
  "price": 1500,
  "stock": 12
}
```

El estado queda como `AVAILABLE` si el stock es mayor que cero y `OUT_OF_STOCK` si es cero.

### Usuarios

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/users` | Listar usuarios. |
| GET | `/api/users/:id` | Obtener un usuario. |
| POST | `/api/users` | Crear un usuario. |
| PATCH | `/api/users/:id` | Actualizar datos permitidos. |
| DELETE | `/api/users/:id` | Eliminar un usuario. |

Ejemplo de creación:

```json
{
  "firstName": "Martín",
  "lastName": "Ferrer",
  "email": "martin@example.com",
  "password": "cambiar-esta-clave",
  "role": "USER"
}
```

Los roles permitidos son `ADMIN` y `USER`. Las respuestas de usuarios nunca incluyen el campo `password`. **Nota:** esta pre-entrega no implementa autenticación ni hashing de contraseñas; no debe utilizarse en producción con credenciales reales.

## Decisiones y alcance

Esta entrega implementa únicamente Products y Users, tal como pide el briefing del Módulo 1. Los módulos anteriores de pedidos y entregas no se incluyen en las rutas activas porque aún no están refactorizados bajo las tres capas. Se conservan los modelos mínimos necesarios para las dos entidades evaluadas.

## Verificación

```bash
npm run check
```

Para comprobar la validación de entorno, quitá temporalmente `MONGODB_URI` del `.env` y ejecutá `npm start`: el proceso debe finalizar con un mensaje `[CONFIG ERROR]` indicando la variable faltante.

## Estructura

```text
shipnow/
├── src/
│   ├── config/env.config.js
│   ├── constants/index.js
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```
