const express = require('express');
const app = express();
app.get('/', (req,res)=>res.json({message:'Hello from Prakash DevOps Project'}));
app.listen(3000, ()=>console.log('Running on 3000'));
