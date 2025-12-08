# 1. Imagen base de Node.js
FROM node:18-alpine

# 2. Definir directorio de trabajo
WORKDIR /app

# 3. Copiar package.json e instalar dependencias
COPY package*.json ./
RUN npm install --production

# 4. Copiar el resto del proyecto
COPY . .

# 5. Exponer el puerto en el que corre tu app
EXPOSE 8080

# 6. Comando final para iniciar el servidor
CMD ["npm", "start"]
