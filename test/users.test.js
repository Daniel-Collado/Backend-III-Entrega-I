import app from "../src/app.js";
import request from "supertest";
import { expect } from "chai";
import mongoose from "mongoose";

describe("🧪 TEST USERS ROUTER", () => {

    let cookie = null;
    let createdUserId = null;

    // -----------------------------
    // 1 - CREATE USER
    // -----------------------------
    it("Debe crear un usuario correctamente", async () => {
        const res = await request(app)
        .post("/api/sessions/register")
        .send({
            first_name: "Juan Carlos",
            last_name: "Batman",
            email: "casero@test.com",
            password: "1234"
        });

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");

        createdUserId = res.body.payload;

        expect(createdUserId).to.be.a("string");
    });

    // -----------------------------
    // 2 - USER LOGIN
    // -----------------------------
    it("Debe loguear al usuario exitosamente", async () => {
        const res = await request(app)
        .post("/api/sessions/login")
        .send({
            email: "casero@test.com",
            password: "1234"
        });

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.message).to.equal("Logged in");

        const cookies = res.headers["set-cookie"];
        expect(cookies).to.exist;

        cookie = cookies[0].split(";")[0];
        expect(cookie).to.include("coderCookie=");
    })

    // -----------------------------
    // 3 - USER LOGOUT
    // -----------------------------
    it("Debe cerrar sesión correctamente", async () => {
        const res = await request(app)
            .get("/api/sessions/logout")
            .set("Cookie", cookie);

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
        expect(res.body.message).to.equal("Logged out");
    })

    // -----------------------------
    // 4 - GET ALL USERS
    // -----------------------------
    it("Debe obtener todos los usuarios", async () => {
        const res = await request(app).get("/api/users");

        expect(res.status).to.equal(200);
        expect(res.body.payload).to.be.an("array");
        expect(res.body.payload.length).to.be.greaterThan(0);
    });

    // -----------------------------
    // 5 - GET USER BY ID
    // -----------------------------
    it("Debe obtener un usuario por ID", async () => {
        const res = await request(app).get(`/api/users/${createdUserId}`);

        expect(res.status).to.equal(200);
        expect(res.body.payload).to.be.an("object");
        expect(res.body.payload._id).to.equal(createdUserId);
    });

    // -----------------------------
    // 6 - UPDATE USER
    // -----------------------------
    it("Debe actualizar un usuario", async () => {
        const res = await request(app)
        .put(`/api/users/${createdUserId}`)
        .send({ first_name: "JuanUpdated" });

        expect(res.status).to.equal(200);

        const updated = await request(app).get(`/api/users/${createdUserId}`);
        expect(updated.body.payload.first_name).to.equal("JuanUpdated");
    });

    // -----------------------------
    // 7 - DELETE USER
    // -----------------------------
    it("Debe borrar un usuario", async () => {
        const res = await request(app).delete(`/api/users/${createdUserId}`);

        expect(res.status).to.equal(200);

        // buscarlo nuevamente debe dar 404
        const lookup = await request(app).get(`/api/users/${createdUserId}`);
        expect(lookup.status).to.equal(404);
    });

});
