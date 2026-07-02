
# API RESTFUL La Forja del Dragon 
Api de productos para pagina de venta de productos.

    //Recurso 
        "products"
    //endpoint 
        /api/products


# Forma de autenticacion 
    Metodo: POST 
    Endpoint: /api/auth/login 
    Body: { "email": "user@example.com", "password": "password123"}


una vez generado el token copiarlo en el Auth>Bearer de cada peticion post put y delete a /api/products

# SEEDERS 
//datos de ejemplo para cargar en la base de datos.

    npm run seed

# Metodos sin autenticacion
    GET /api/products    lista de productos
    GET /api/products:id producto especifico

# Metodos con autenticacion
//crea un producto, 

        Metodo: POST 
        Endpoint: /api/products
        Auth/Bearer:  TOKEN 
        Body: {
            "nombre": "",
            "precio": "",
            "imagen": "",
            "categoria": "",
            "descripcion": ""
            }      

//elimina un producto

        Metodo: DELETE 
        Endpoint: /api/products/:id 
        Auth/Bearer:  TOKEN 

//modifica un producto, el body puede ser solo con los datos a modificar, los datos faltantes no se modifican

        Metodo: PUT 
        Endpoint: /api/products/:id 
        Auth/Bearer:  TOKEN 
        Body: {
            "nombre": "",
            "precio": "",
            "imagen": "",
            "categoria": "",
            "descripcion": ""
            },  


