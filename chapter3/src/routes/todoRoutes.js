import express from 'express';
import db from '../db.js';

const router = express.Router();

// get all todos for a loged-in user
router.get('/', async (req, res) =>{
   const getTodos = db.prepare(`SELECT * FROM todos WHERE user_id = ?`);
   const todos = getTodos.all(req.userId)
   res.json(todos);
})

// create a new todo for a logged-in user
router.post('/', async (req, res) => {

})

// update a todo by id for a logged-in user
router.put('/:id', async (req, res) => {

})

// delete a todo by id for a logged-in user
router.delete('/:id', async (req, res) => {

})

export default router;