import app from "../src/app.js";
import request from "supertest";
import { expect } from "chai";
import fs from "fs";
import path from "path";

// Ruta a un archivo de prueba para el upload
const testImagePath = path.join(process.cwd(), "test", "mocks", "fake-image.jpg");

// Crear archivo fake si no existe
if (!fs.existsSync(testImagePath)) {
    fs.mkdirSync(path.dirname(testImagePath), { recursive: true });
    fs.writeFileSync(testImagePath, "fake image content");
}

describe("🧪 TEST PETS ROUTER", () => {

    let createdPetId = null;

    // ----------------------------------------
    // 1️⃣ CREAR MASCOTA SIN IMAGEN
    // ----------------------------------------
    it("Debe crear una mascota correctamente", async () => {
        const res = await request(app)
            .post("/api/pets")
            .send({
                name: "Fatiga",
                specie: "dog",
                birthDate: "2020-05-14"
            });

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.payload).to.be.an("object");
        expect(res.body.payload._id).to.be.a("string");

        createdPetId = res.body.payload._id;
    });

    // ----------------------------------------
    // 2️⃣ ERROR: Crear mascota con datos incompletos
    // ----------------------------------------
    it("Debe devolver 400 si faltan campos al crear mascota", async () => {
        const res = await request(app)
            .post("/api/pets")
            .send({
                name: "SinSpecie"
            });

        expect(res.status).to.equal(400);
        expect(res.body.status).to.equal("error");
        expect(res.body.error).to.equal("Incomplete values");
    });

    // ----------------------------------------
    // 3️⃣ OBTENER TODAS LAS MASCOTAS
    // ----------------------------------------
    it("Debe obtener todas las mascotas", async () => {
        const res = await request(app).get("/api/pets");

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.payload).to.be.an("array");
        expect(res.body.payload.length).to.be.greaterThan(0);
    });

    // ----------------------------------------
    // 4️⃣ OBTENER UNA MASCOTA POR ID
    // ----------------------------------------
    it("Debe obtener una mascota por ID", async () => {
        const res = await request(app).get(`/api/pets/${createdPetId}`);

        expect(res.status).to.equal(200);
        expect(res.body.payload).to.be.an("object");
        expect(res.body.payload._id).to.equal(createdPetId);
    });

    // ----------------------------------------
    // 5️⃣ ERROR: Mascota inexistente → 404
    // ----------------------------------------
    it("Debe devolver 404 si la mascota no existe", async () => {
        const res = await request(app).get("/api/pets/123456789012345678901234");

        expect(res.status).to.equal(404);
        expect(res.body.status).to.equal("error");
        expect(res.body.error).to.equal("pet not found");
    });

    // ----------------------------------------
    // 6️⃣ CREAR MASCOTA CON IMAGEN
    // ----------------------------------------
    it("Debe crear una mascota con imagen correctamente", async () => {
        const res = await request(app)
            .post("/api/pets/withimage")
            .field("name", "Smelly")
            .field("specie", "cat")
            .field("birthDate", "2021-01-01")
            .attach("image", testImagePath);

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.payload.image).to.be.a("string");
    });

    // ----------------------------------------
    // 7️⃣ ACTUALIZAR UNA MASCOTA
    // ----------------------------------------
    it("Debe actualizar una mascota existente", async () => {
        const res = await request(app)
            .put(`/api/pets/${createdPetId}`)
            .send({ name: "FatigaUpdated" });

        expect(res.status).to.equal(200);

        const updated = await request(app).get(`/api/pets/${createdPetId}`);
        expect(updated.body.payload.name).to.equal("FatigaUpdated");
    });

    // ----------------------------------------
    // 8️⃣ ERROR: Actualizar mascota inexistente → 404
    // ----------------------------------------
    it("Debe devolver 404 al intentar actualizar mascota inexistente", async () => {
        const res = await request(app)
            .put("/api/pets/123456789012345678901234")
            .send({ name: "Nada" });

        expect(res.status).to.equal(404);
        expect(res.body.message).to.equal("pet not found");
    });

    // ----------------------------------------
    // 9️⃣ BORRAR UNA MASCOTA
    // ----------------------------------------
    it("Debe borrar una mascota correctamente", async () => {
        const res = await request(app).delete(`/api/pets/${createdPetId}`);

        expect(res.status).to.equal(200);
        expect(res.body.message).to.equal("pet deleted");

        const lookup = await request(app).get(`/api/pets/${createdPetId}`);
        expect(lookup.status).to.equal(404);
    });

    // ----------------------------------------
    // 🔟 ERROR: Borrar mascota inexistente → 404
    // ----------------------------------------
    it("Debe devolver 404 al borrar mascota inexistente", async () => {
        const res = await request(app).delete("/api/pets/123456789012345678901234");

        expect(res.status).to.equal(404);
        expect(res.body.message).to.equal("pet not found");
    });
});
