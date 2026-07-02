import express from 'express';
import productsRouter from './src/routes/products.router.js';
import cors from 'cors';
import { db } from './firebase-prueba.js';
import authRouter from './src/routes/auth.router.js';

const app = express();


app.use(cors());

app.use(express.json());



app.get('/', (req, res) => {
    res.send('La Forja del Dragón');
});

app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);

app.get("/up", (req, res) => {
    res.json({ status: "OK", message: "Servidor Activo" });
});

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

export default app;