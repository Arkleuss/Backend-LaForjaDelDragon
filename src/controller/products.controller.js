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
    const product = await getProductByIdM(id);    
    const productChanges = req.body;
    if (!productChanges.nombre && !productChanges.precio && !productChanges.imagen && !productChanges.categoria && !productChanges.descripcion) {
        return res.status(400).json({ message: "Al menos un campo debe ser proporcionado" });
    }
    for (const key in productChanges) {
        product[key] = productChanges[key];
    }
    const updatedProduct = await updateProductM(id, product);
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


