import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const {username, password} = req.body;
    const hashedPassword = bcrypt.hashSync(password, 8);
    console.log(`hashedPassword: ${hashedPassword}`);
   try {
    const insertUser = db.prepare(`INSERT INTO users (username, password) VALUES (?, ?)`);
    const result = insertUser.run(username, hashedPassword);

    // Create default todo
    const defaultTodo = `Insert your first todo here`;
    const insertTodo = db.prepare(`INSERT INTO todos (user_id, task) VALUES (?, ?)`);
    insertTodo.run(result.lastInsertRowid, defaultTodo);

    // Create JWT token
    const token = jwt.sign({ id: result.lastInsertRowid }, process.env.JWT_SECRET, {
        expiresIn: '24h'
    });

    // Send success response with token
    res.status(201).json({ message: 'User registered successfully', token });

} catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ message: 'Internal server error' });
}
});
router.post('/login', async (req, res) => {
    
})

export default router;