import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const swaggerOptions = {
    definition: {
        openapi: "3.0.1",
        info: {
        title: "AdoptMe API",
        version: "1.0.0",
        description: "Documentación oficial de la API AdoptMe (Backend III - Coderhouse)",
        },
        servers: [
        { url: "http://localhost:8080" }
        ],
    },
    apis: [path.join(__dirname, "*.yaml")], 
};
