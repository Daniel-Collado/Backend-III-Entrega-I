import app from "../src/app.js";
import request from "supertest";
import { expect } from "chai";
import mongoose from "mongoose";

describe("🧪 TEST ADOPTION ROUTER", () => {

    let userId = null;
    let petId = null;
    let adoptionId = null;

    //Crear usuario
    it("Debe crear un usuario correctamente", async () => {
        const res = await request(app)
        .post("/api/sessions/register")
        .send({
            first_name: "Raul",
            last_name: "Portal",
            email: "mascotas@test.com",
            password: "1234"
        });

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");

        userId = res.body.payload;

        expect(userId).to.be.a("string");
    });

    //Crear mascota
    it("Debe crear una mascota", async () => {
        const res = await request(app)
            .post("/api/pets")
            .send({
                name: "Firulais",
                specie: "dog",
                birthDate: "2020-05-14"
            });

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");

        petId = res.body.payload._id;
        expect(petId).to.be.a("string");
    });

    //Crear adopción
    it("Debe crear una adopción", async () => {
        const res = await request(app)
        .post(`/api/adoptions/${userId}/${petId}`)

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");

        adoptionId = res.body.payload._id;
        expect(adoptionId).to.be.a("string");
    })

    //Adopción por ID
    it("Debe obtener una adopción por ID", async () => {
        const res= await request(app).get(`/api/adoptions/${adoptionId}`);

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.payload).to.be.an("object");
        expect(res.body.payload._id).to.equal(adoptionId);
    })

    //Todas las adopciones
    it("Debe obtener todas las adopciones", async () => {
        const res = await request(app).get("/api/adoptions");

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.payload).to.be.an("array");
        expect(res.body.payload.length).to.be.greaterThan(0);
    });

    it("Debe devolver 404 si el usuario no existe al crear adopción", async () => {
        const fakeUserId = "64b6a9ef5f46c2d8b6e9a111";

        const res = await request(app)
        .post(`/api/adoptions/${fakeUserId}/${petId}`);

        expect(res.status).to.equal(404);
        expect(res.body.error).to.equal("User not found")
    });

    it("Debe devolver 404 si la mascota no existe al crear adopción", async () => {
        const fakePetId = "64b6a9ef5f46c2d8b6e9a222";

        const res = await request(app)
        .post(`/api/adoptions/${userId}/${fakePetId}`);

        expect(res.status).to.equal(404);
        expect(res.body.error).to.equal("Pet not found");
    });

    it("Debe devolver 400 si la mascota ya fue adoptada", async () => {
        await request(app)
        .post(`/api/adoptions/${userId}/${petId}`);

        const res = await request(app)
        .post(`/api/adoptions/${userId}/${petId}`);

        expect(res.status).to.equal(400);
        expect(res.body.error).to.equal("Pet is already adopted");
    });

    it("Debe devolver 404 al buscar una adopción inexistente", async () => {
        const fakeAdoptionId = "64b6a9ef5f46c2d8b6e9a333";

        const res = await request(app)
        .get(`/api/adoptions/${fakeAdoptionId}`);

        expect(res.status).to.equal(404);
        expect(res.body.error).to.equal("Adoption not found");
    });

    it("Debe devolver 400 si el ID de adopción es inválido", async () => {
        const res = await request(app)
        .get(`/api/adoptions/xyz`);

        expect (res.status).to.equal(400);
        expect(res.body.error).to.equal("Invalid ID format");
    });

});