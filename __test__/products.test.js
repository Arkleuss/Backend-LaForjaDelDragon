import request from "supertest"
import app from "../app"

let token;
let productId;

beforeAll(async () => {
    // Simular el inicio de sesión y obtener el token
    const loginResponse = await request(app)
        .post("/api/auth/login")
        .send({ 
            email: "user@example.com",
            password: "password123"
        });
    token = loginResponse.body;
});

describe("CRUD /api/products", () => {
    test("GET /api/products - Debería devolver todos los productos", async () => {
        const response = await request(app).get("/api/products");
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
    })

    test("POST /api/products debe crear un producto", async () => {
        const response = await request(app)
            .post("/api/products")
            .set("Authorization", `Bearer ${token}`)
            .send(
                {
            "nombre": "prueba",
            "precio": "999",
            "imagen": "prueba.jpg",
            "categoria": "prueba",
            "descripcion": "prueba"
            }    
            );

        expect(response.status).toBe(201);
        expect(response.body.id).toBeDefined();
        expect(response.body.nombre).toBe("prueba");
        expect(response.body.precio).toBe("999");
        expect(response.body.imagen).toBe("prueba.jpg");
        expect(response.body.categoria).toBe("prueba");
        expect(response.body.descripcion).toBe("prueba");

        productId = response.body.id;
    });

    test("GET /api/products/:id debe devolver el producto creado", async () => {
        const response = await request(app).get(`/api/products/${productId}`);

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(productId);
        expect(response.body.nombre).toBe("prueba");
    });

    test("PUT /api/products/:id debe actualizar el producto", async () => {
        const response = await request(app)
        .put(`/api/products/${productId}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
            nombre: "prueba actualizada",
            precio: "2000",
            imagen: "prueba_actualizada.jpg",
            categoria: "prueba",
            descripcion: "prueba actualizada"
        });
        

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(productId);
        expect(response.body.nombre).toBe("prueba actualizada");
        expect(response.body.precio).toBe("2000");
        expect(response.body.imagen).toBe("prueba_actualizada.jpg");
        expect(response.body.categoria).toBe("prueba");
        expect(response.body.descripcion).toBe("prueba actualizada");
    });

    test("DELETE /api/products/:id debe eliminar el producto", async () => {
        const response = await request(app)
        .delete(`/api/products/${productId}`)
        .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
    });

    test("GET /api/products/:id debe responder 404 luego de eliminar", async () => {
        const response = await request(app).get(`/api/products/${productId}`);

        expect(response.status).toBe(404);
    });