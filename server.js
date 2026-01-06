const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req,res)=>res.send('Auric Backend Running'));
app.get('/admin', (req,res)=>res.send('Admin Panel Placeholder'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Server started'));
