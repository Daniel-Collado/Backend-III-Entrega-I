import { errorDictionary } from "../services/errors/errorDictionary.js";
import EError from "../services/errors/EError.js";

export const errorHandler = (err, req, res, next) => {
    console.error(`[ERROR] ${err.name}: ${err.message}`);
    console.error("Causa:", err.cause);

    let status;

    switch (err.code) {
        case EError.MISSING_FIELDS_ERROR: // 4
            status = 400;
            break;

        case EError.USER_EXISTS_ERROR: // 5
            status = 409;
            break;

        case EError.AUTH_ERROR: // 6
            status = 401;
            break;

        case EError.ROUTING_ERROR: // 3
            status = 404;
            break;

        case EError.INVALID_TYPES_ERROR: // 1
            status = 400;
            break;

        case EError.DATABASE_ERROR: // 2
            status = 500;
            break;

        default:
            status = 500;
    }

    return res.status(status).json({
        status: "error",
        error: err.name,
        message: err.message,
        cause: err.cause || "No especificada",
        description: errorDictionary[err.code] || "Error desconocido"
    });
};
