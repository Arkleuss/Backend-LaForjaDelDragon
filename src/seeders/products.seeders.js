import { db } from '../../firebase-prueba.js';

import { collection, addDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

const productsSeeders = [
    {
    "nombre": "Bulbasaur",
    "precio": 7600,
    "imagen": "https://i.ibb.co/3yZVMKLQ/bulbasaur01.webp",
    "categoria": "impresiones",
    "descripcion": "Miniatura de Bulbasaur impresa en 3D, pintada a mano, tamaño 10x10 cm."
    },
    {
    "nombre": "Squirtle",
    "precio": 7500,
    "imagen": "https://i.ibb.co/WvNxkqTs/squirtle01.webp",
    "categoria": "impresiones",
    "descripcion": "Miniatura de Squirtle impresa en 3D, pintada a mano, tamaño 10x10 cm."
    },
    {
    "nombre": "Charmander",
    "precio": 7500,
    "imagen": "https://i.ibb.co/WNxdLDbY/charmander01.webp",
    "categoria": "impresiones",
    "descripcion": "Miniatura de Charmander impresa en 3D, pintada a mano, tamaño 10x10 cm."
    },
    {
    "nombre": "Cubone",
    "precio": 7000,
    "imagen": "https://i.ibb.co/cXw3P0Mb/cubone01.webp",
    "categoria": "impresiones",
    "descripcion": "Miniatura de Cubone impresa en 3D, pintada a mano, tamaño 10x10 cm."
    },
    {
    "nombre": "Drake rojo",
    "precio": 6000,
    "imagen": "https://i.ibb.co/sp29w9p9/Drake1.webp",
    "categoria": "impresiones",
    "descripcion": "Miniatura de Drake rojo impresa en 3D, pintada a mano, tamaño 10x10 cm."
    },
    {
    "nombre": "Eladrin",
    "precio": 6000,
    "imagen": "https://i.ibb.co/8DGysrHk/Eladrin1.webp",
    "categoria": "impresiones",
    "descripcion": "Miniatura de un Eladrin del otoño impresa en 3D, pintada a mano, tamaño 10x10 cm."
    },
    {
    "nombre": "Set de dados (amarillo)",
    "precio": 8549,
    "imagen": "https://i.ibb.co/Hfqg4jB6/dados-amarillo.webp",
    "categoria": "dados",
    "descripcion": "Set de dados de color amarillo, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Set de dados (azul)",
    "precio": 8549,
    "imagen": "https://i.ibb.co/1Ytm0D6X/dados-azul.webp",
    "categoria": "dados",
    "descripcion": "Set de dados de color azul, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Set de dados (celeste)",
    "precio": 8549,
    "imagen": "https://i.ibb.co/ymtBFKbZ/dados-celeste.jpg",
    "categoria": "dados",
    "descripcion": "Set de dados de color celeste, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Set de dados (negro)",
    "precio": 8900,
    "imagen": "https://i.ibb.co/MxDy60Yx/dados-negroglow.webp",
    "categoria": "dados",
    "descripcion": "Set de dados de color negro con efecto glow, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Set de dados (verde)",
    "precio": 8549,
    "imagen": "https://i.ibb.co/Qjj9jyRv/dados-verdeoscuro.jpg",
    "categoria": "dados",
    "descripcion": "Set de dados de color verde oscuro, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Set de dados (rojo)",
    "precio": 8549,
    "imagen": "https://i.ibb.co/8DHjx8DC/dados-rojo.webp",
    "categoria": "dados",
    "descripcion": "Set de dados de color rojo, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Set de dados (violeta)",
    "precio": 8549,
    "imagen": "https://i.ibb.co/r21wMmzv/dados-violeta.jpg",
    "categoria": "dados",
    "descripcion": "Set de dados de color violeta, ideal para juegos de mesa y rol."
    },
    {
    "nombre": "Torre de dados (verde)",
    "precio": 15000,
    "imagen": "https://i.ibb.co/d0w06WxC/Torre-Verde1.jpg",
    "categoria": "dados",
    "descripcion": "Torre de dados grande de color verde, ideal para organizar y almacenar dados."
    },
    {
    "nombre": "Mini torre (azul)",
    "precio": 10000,
    "imagen": "https://i.ibb.co/8LJf1T2x/Mini-torre2.webp",
    "categoria": "dados",
    "descripcion": "Torre de dados pequeña de color azul, ideal para organizar y almacenar dados."
    },
    {
    
    "nombre": "Remera Alianza",
    "precio": 25000,
    "imagen": "https://i.ibb.co/277RHJdh/remera-Alianza-By-N.webp",
    "categoria": "remeras",
    "descripcion": "Remera con diseño de la Alianza, talles S a XL."
    },
    {
    
    "nombre": "Remera Horda",
    "precio": "25000",
    "imagen": "https://i.ibb.co/F4VxgGdP/remera-Horda-By-N.webp",
    "categoria": "remeras",
    "descripcion": "Remera con diseño de la Horda, talles S a XL.",
    
    }
];

const createProducts = () => {
    productsSeeders.forEach(async (product) => {
        await addDoc(productsCollection, product);
    });
};

createProducts();