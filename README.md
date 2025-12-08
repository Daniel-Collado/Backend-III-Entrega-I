# 🐾 AdoptMe API

Backend III - Coderhouse  
Proyecto con Arquitectura en Capas, Swagger, Testing, Mocking, Gestión de Archivos y Docker.

---

## 📌 Descripción General

AdoptMe es una API REST desarrollada en Node.js + Express + MongoDB, organizada con arquitectura profesional (DAO → Repository → Service → Controller) y abarcando todos los elementos pedidos en la cursada:

✔ CRUD completo de **Users**, **Pets** y **Adoptions**  
✔ Gestión de archivos con Multer (subida de **imágenes** y **documentos**)  
✔ Autenticación con JWT + Cookies  
✔ Manejo de sesiones: **login**, **logout**, **last_connection**  
✔ Documentación Swagger  
✔ Testing funcional (Mocha + Chai + Supertest)  
✔ Mocking con Faker.js  
✔ Base de datos en memoria para testing (MongoMemoryServer)  
✔ Manejo centralizado de errores (CustomError + EError)  
✔ Dockerfile + Imagen publicada en DockerHub  

---

# 🚀 Iniciar el Proyecto

### 1️⃣ Instalar dependencias

```bash

npm install
2️⃣ Crear el archivo .env

MONGO_URI=mongodb+srv://<usuario>:<password>@cluster0.xxx.mongodb.net/Adoptme

🔹 Si se corre sin Docker, se puede usar Mongo local:
MONGO_URI=mongodb://127.0.0.1:27017/adoptme

3️⃣ Ejecutar el servidor

npm run dev

Salida esperada:

🟢 Conectado a MongoDB
Listening on 8080


📘 Documentación Swagger

Acceso vía:

👉 http://localhost:8080/api/docs

Incluye las colecciones completas:

Users

Pets

Sessions

Adoptions

Mocking

Schemas

📂 Arquitectura del Proyecto

src/
 ├─ app.js
 ├─ controllers/
 ├─ routes/
 ├─ services/
 ├─ dao/
 ├─ repository/
 ├─ utils/
 ├─ public/
 ├─ mock/
 └─ docs/
test/
 ├─ users.test.js
 ├─ pets.test.js
 ├─ adoption.test.js
 └─ setup.js

Flujo de una petición:
Route → Controller → Service → Repository → DAO → MongoDB

🐶 Pets – Endpoints

CRUD

GET /api/pets

POST /api/pets

GET /api/pets/:pid

PUT /api/pets/:pid

DELETE /api/pets/:pid

Subida de imágenes


📌 Crear mascota con imagen

POST /api/pets/withimage

Body (form-data):

name

specie

birthDate

image (file)

Guarda archivos en:

/public/pets

👤 Users – Endpoints principales

CRUD

GET /api/users

GET /api/users/:uid

PUT /api/users/:uid

DELETE /api/users/:uid


📄 Subida de Documentos

POST /api/users/:uid/documents

Acepta uno o múltiples archivos.

Guarda en:

/public/documents

Estructura guardada en el modelo:

{
  "name": "dni_frontal.png",
  "reference": "/public/documents/173010203-dni_frontal.png"
}
Campos agregados al User
documents: []

last_connection: Date (se actualiza en login/logout)

🔐 Sessions – Autenticación

POST /api/sessions/register

Crea un usuario.

POST /api/sessions/login

Retorna cookie coderCookie

Actualiza last_connection

GET /api/sessions/logout

Elimina cookie

Actualiza last_connection

GET /api/sessions/current

Muestra la sesión activa.

🐾 Adoptions – Flujo completo

Crear adopción

POST /api/adoptions/:uid/:pid

Valida:

usuario existente

mascota existente

mascota no adoptada

Respuesta:

{ "status": "success", "message": "Pet adopted" }

Obtener adopciones

GET /api/adoptions
GET /api/adoptions/:aid


🧪 Testing – Mocha + Chai + Supertest
Ubicación:

test/
 ├─ users.test.js
 ├─ pets.test.js
 ├─ adoption.test.js
 └─ setup.js

Incluye:

✔ CRUD users
✔ CRUD pets
✔ Crear mascota con imagen
✔ Upload de documentos
✔ Register + Login + Logout
✔ Manejo de cookies
✔ Validación de errores (400, 404)
✔ MongoMemoryServer para aislamiento

Ejecutar tests

npm test

Salida esperada:

20 passing
0 failing

📦 Mocking con Faker.js
GET /api/mockingpets → Mascotas fake

GET /api/mockingusers → Usuarios fake

POST /api/generateData → Inserta datos reales


🧩 Manejo de Errores – CustomError
Ejemplo:

{
  "status": "error",
  "error": "PetNotFound",
  "cause": "No existe la mascota con ID X"
}


🐳 Docker – Build, Run y DockerHub

✔ Construir la imagen

docker build -t adoptme-api .

✔ Ejecutar el contenedor

docker run -p 8080:8080 adoptme-api

Acceso:

👉 http://localhost:8080


🌐 Imagen pública en Docker Hub
Descargar imagen oficial:

docker pull danieldevprojects/adoptme-api:latest

Enlace público:

👉 https://hub.docker.com/r/danieldevprojects/adoptme-api

Ejecutar imagen de DockerHub:

docker run --env-file .env -p 8080:8080 danieldevprojects/adoptme-api


📄 .dockerignore

node_modules
.git
.gitignore
.env
test
Dockerfile
.vscode
*.md

👨‍🎓 Autor

Daniel Collado
Proyecto final Backend III – Coderhouse
Basado en plantilla oficial AdoptMe + ampliaciones según consignas.