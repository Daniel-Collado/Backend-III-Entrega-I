import { errorDictionary } from "../services/errors/errorDictionary.js";

export const errorHandler = (err, req, res, next) => {
    console.error(`[ERROR] ${err.name}: ${err.messsage}`);
    console.error("Causa:", err.cause);


    const status =
        err.code === 4 ? 400 :
        err.code === 5 ? 409 :
        err.code === 6 ? 401 :
        500;

    res.status(status).json({
        status: "error",
        error: err.name,
        message: err.message,
        cause: err.cause || "No especificada",
        description: errorDictionary[err.code] || "Error desconocido",
    });
};