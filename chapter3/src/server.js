import express from 'express';
import path, {dirname} from 'path';
import {fileURLToPath} from 'url';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);

app.use(express.static(path.join(__dirname, '../public')));
app.get('/', (req, res) => {
     res.sendFile(path.join(__dirname, '../public/index.html'));
})

app.use(express.json());
app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);

app.listen(PORT, () => {
    console.log(`server works on port ${PORT}`);

})

