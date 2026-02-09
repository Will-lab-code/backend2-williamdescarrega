# Backend II – Entrega N°1  
## CRUD de Usuarios + Autenticación con Passport y JWT

Este proyecto corresponde a la **Entrega N°1 del curso Programación Backend II (Coderhouse)**.  
Implementa un sistema de gestión de usuarios con **autenticación y autorización**, utilizando **Passport**, **JWT**, **bcrypt** y **MongoDB (Atlas)**.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- MongoDB (MongoDB Atlas)
- Mongoose
- Passport
  - passport-local
  - passport-jwt
- JSON Web Tokens (JWT)
- bcrypt
- dotenv
- cookie-parser
- nodemon (dev)

---

## 📂 Estructura del proyecto

📦 proyecto
├─ .env
├─ .env.example
├─ .gitignore
├─ package.json
├─ README.md
└─ src
├─ app.js
├─ server.js
├─ config
│ └─ passport.config.js
├─ db
│ └─ mongo.js
├─ middlewares
│ └─ authorization.js
├─ models
│ └─ user.model.js
├─ routes
│ ├─ users.router.js
│ └─ sessions.router.js
└─ utils
└─ jwt.js


---

## ⚙️ Configuración del entorno

### 1️⃣ Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd backend-ii-entrega-1
2️⃣ Instalar dependencias
npm install
3️⃣ Variables de entorno
Crear un archivo .env en la raíz del proyecto basándose en .env.example:

PORT=8080
MONGO_URL=mongodb+srv://<user>:<password>@<cluster>/<dbname>?retryWrites=true&w=majority
JWT_SECRET=super_super_secret_key
JWT_COOKIE_NAME=authToken
⚠️ Asegurarse de tener habilitada la IP en MongoDB Atlas (Network Access).

▶️ Ejecución del proyecto
Modo desarrollo
npm run dev
El servidor quedará disponible en:

http://localhost:8080
🔐 Modelo de Usuario
El modelo User incluye los siguientes campos:

first_name (String)

last_name (String)

email (String – único)

age (Number)

password (String – encriptada con bcrypt)

cart (ObjectId – referencia a Carts)

role (String – valor por defecto: "user")

La contraseña se almacena hasheada utilizando bcrypt.hashSync.

📌 Endpoints principales
🔹 Health check
GET /health

Respuesta:

{ "status": "ok" }
🔹 Registro de usuario
POST /api/sessions/register

Body:

{
  "first_name": "William",
  "last_name": "Descarrega",
  "email": "will@test.com",
  "age": 32,
  "password": "1234"
}
Respuesta exitosa:

{
  "status": "success",
  "payload": {
    "id": "user_id",
    "email": "will@test.com"
  }
}
🔹 Login de usuario
POST /api/sessions/login

Body:

{
  "email": "will@test.com",
  "password": "1234"
}
Genera un JWT

Se almacena en una cookie httpOnly

Respuesta:

{
  "status": "success",
  "message": "Logged in"
}
🔹 Usuario actual (JWT requerido)
GET /api/sessions/current

Requiere cookie authToken válida

Respuesta:

{
  "status": "success",
  "payload": {
    "_id": "user_id",
    "first_name": "William",
    "last_name": "Descarrega",
    "email": "will@test.com",
    "age": 32,
    "role": "user"
  }
}
🔹 Logout (opcional)
POST /api/sessions/logout

Elimina la cookie del JWT

🔒 Autenticación y Autorización
Autenticación implementada con Passport Local

Autorización y persistencia de sesión mediante JWT

Estrategia current valida el usuario a partir del token

En caso de token inválido o inexistente, se devuelve 401 Unauthorized

✅ Cumplimiento de la consigna
✔ CRUD de usuarios

✔ Modelo User con campos requeridos

✔ Encriptación de contraseñas con bcrypt

✔ Passport configurado correctamente

✔ Login con JWT

✔ Endpoint /api/sessions/current

✔ Manejo de errores ante token inválido o inexistente

👨‍💻 Autor
William Descarrega
Entrega realizada para el curso Programación Backend II – Coderhouse