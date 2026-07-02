import { db } from '../../firebase-prueba.js';
import { collection, getDocs, addDoc, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const productsCollection = collection(db, 'products');

export const getProductsM = async () => {
    const snapshot = await getDocs(productsCollection);
    const products= [];

    snapshot.forEach(doc => {
        products.push({ id: doc.id, ...doc.data() });
    });

    return products;    
}
export const getProductByIdM = async (id) => {
    const productRef = doc(productsCollection, id);
    const snapshot = await getDoc(productRef);
    if (snapshot.exists()) {
        return { id: snapshot.id, ...snapshot.data() };
    }
    return null;
}

export const createProductM = async (product) => {
    const productRef = await addDoc(productsCollection, product);

    return { id: productRef.id, ...product };
}

export const updateProductM = async (id, product) => {
    const productRef = doc(productsCollection, id);
    const snapshot = await getDoc(productRef);
    if (!snapshot.exists()) {
        return null;
    }
    await updateDoc(productRef, product);
        return { id, ...product };
    
}

export const deleteProductM = async (id) => {
    const productRef = doc(productsCollection, id);
    const snapshot = await getDoc(productRef);
    if (!snapshot.exists()) {
        return null;
    }
    const deletedProduct = { id: snapshot.id, ...snapshot.data() };
    await deleteDoc(productRef);
    return deletedProduct;
}