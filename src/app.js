import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mockRouter from './routes/mock.router.js'
import { errorHandler } from './middlewares/errorHandler.js';
import { swaggerOptions } from './docs/info.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

// Swagger
const swaggerSpecs = swaggerJsdoc(swaggerOptions);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.use('/api', mockRouter );
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);

app.use(errorHandler);


if (process.env.NODE_ENV !== "test") {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log("🟢 Conectado a MongoDB"))
        .catch(err => console.error("🔴 Error de conexión a MongoDB:", err));

    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => console.log(`Listening on ${PORT}`));
}

export default app;
