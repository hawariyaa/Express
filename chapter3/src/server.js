import express from 'express';
const app = express();
const PORT = process.env.PORT || 3000;
import path, {dirname} from 'path';
import {fileURLToPath} from 'url';

const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);

app.use(express.static(path.join(__dirname, '../public')));
app.get('/', (req, res) => {
     res.sendFile(path.join(__dirname, '../public/index.html'));
})

app.listen(PORT, () => {
    console.log(`server works on port ${PORT}`);

})