const express = require('express');
const app = express();
const port = 3000;
app.listen(port,(() => console.log(`server started on port: ${port}`)));
app.get('/', (req, res) => {
    res.sendStatus(200);
})
app.get('/dashboard', (req, res) =>{
    console.log("hit the dashboard route");
    res.sendStatus(200);
    res.send("welcome to the dashboard");
})
// this are the four lines of code we need to create a server that is officially 
// listenning to incoming requests over the internet

app.post('/dashboard', (req, res)=>{
    const userData = req.body;
    console.log("User data received:", userData);
    res.status(201);
})