# 🐾 Adoptme - Mocking y Generación de Datos con Faker

## Iniciar el proyecto

```bash
npm install
npm run dev

El servidor iniciará en:

http://localhost:8080

Y en la consola verás:

🟢 Conectado a MongoDB
Listening on 8080


🧩 Endpoints principales

1️⃣ Generar mascotas falsas (solo en memoria)

GET http://localhost:8080/api/mockingpets

Devuelve 100 mascotas falsas generadas con Faker.
No las guarda en MongoDB.
Útil para testear estructura de datos.

2️⃣ Generar usuarios falsos (solo en memoria)

GET http://localhost:8080/api/mockingusers

No los guarda en la base de datos.

Todos tienen la contraseña "coder123" hasheada y el role aleatorio (user o admin) como pedía la consigna.

3️⃣ Generar e insertar datos reales en MongoDB

POST http://localhost:8080/api/generateData

Content-Type: application/json


{
  "users": 10,
  "pets": 5
}

📤 Respuesta esperada:

{
  "status": "success",
  "message": "Datos generados e insertados correctamente",
  "summary": {
    "usersInserted": 10,
    "petsInserted": 5
  }
}

💾 Luego se puede verificar en los endpoints reales:

GET http://localhost:8080/api/users

GET http://localhost:8080/api/pets