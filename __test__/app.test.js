import request from "supertest";
import app from "../app";


describe("GET /", () => {
    test("Debería responder con un mensaje de bienvenida", async () => {
        const response = await request(app).get("/");
        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("La Forja del Dragón");
    });

});