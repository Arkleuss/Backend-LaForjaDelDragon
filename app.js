import express from 'express';
import productsRouter from './src/routes/products.router.js';
import cors from 'cors';
import { db } from './firebase-prueba.js';
import authRouter from './src/routes/auth.router.js';

const app = express();


app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use(cors());

app.get('/', (req, res) => {
    res.send('La Forja del Dragón');
});

app.get("/up", (req, res) => {
    res.json({ status: "OK", message: "Servidor UP" });
});

export default app;