import {generateToken} from '../utils/token.generator.js';
const defaultUser = {
    email: "user@example.com",
    password: "password123"
};


export const login = async (req, res) => {
    if (!req.body.email || !req.body.password) {
        console.log(req.body);
        console.log(req.body.email);
        return res.status(400).json({ message: "Faltan credenciales" });
    }
    const { email, password } = req.body;
    if (email !== defaultUser.email || password !== defaultUser.password) {
        return res.status(401).json({ message: "Credenciales inválidas" });
    }
    const token = generateToken(defaultUser);
    res.json(token );
};