import {getProductsM, 
    getProductByIdM, 
    createProductM, 
    updateProductM,
    deleteProductM
    } from '../models/Product.js';
import { collection, getDocs, addDoc } from 'firebase/firestore';

export const getProducts = async (req, res) => {
    const products = await getProductsM();
    res.json(products);
}

export const getProductById = async (req, res) => {
    const { id } = req.params;
    const product = await getProductByIdM(id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: "Producto no encontrado" });
    }
}
export const createProduct = async (req, res) => {
    const { nombre, precio, imagen, categoria, descripcion } = req.body;
    if (!nombre || !precio || !imagen || !categoria || !descripcion) {
        return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }

    const newProduct = await createProductM({ nombre, precio, imagen, categoria, descripcion });
    res.status(201).json(newProduct);
    
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { nombre, precio, imagen, categoria, descripcion } = req.body;
    if (!nombre || !precio || !imagen || !categoria || !descripcion) {
        return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }
    const updatedProduct = await updateProductM(id, { nombre, precio, imagen, categoria, descripcion });
    if (updatedProduct) {
        res.json(updatedProduct);
    } else {
        res.status(404).json({ message: "Producto no encontrado" });
    }   
    
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    const deletedProduct = await deleteProductM(id);
    if (deletedProduct) {
        res.json({ message: "Producto eliminado", product: deletedProduct });
    } else {
        res.status(404).json({ message: "Producto no encontrado" });
    }
};


