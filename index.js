import express from 'express';
import jwt from 'jsonwebtoken';
import 'dotenv/config';
import authMiddleware from './middlewares/auth.js';

const app = express();
app.use(express.json());
const SECRET = process.env.JWT_SECRET;
const router = express.Router();


router.post('/login', (req, res, next) => {
    const { username, password } = req.body;

    const validUsername = 'admin';
    const validPassword = '123';

    if(username === validUsername && password === validPassword) {
        const token = jwt.sign(
            { username },
            SECRET,
            { expiresIn: '1h' }
        );
        res.send({ token });
    } else {
        res.status(401).send('Invalid credentials');
    }
});

app.get('/protected', authMiddleware, (req, res, next) => {
    res.send('Protected route accessed!');
});

app.use(router);

app.listen(3000, () => {
    console.log('Server running');
});