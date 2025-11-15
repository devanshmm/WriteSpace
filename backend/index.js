const express = require ('express'); 
const app = express(); 
const port = 3000; 
app.use(express.json());

const authroutes = require('./src/routes/AuthRoutes')
app.get('/', (req, res)=>{
    res.send('this is devansh !!');
})
app.use('/auth', authroutes);
app.listen(port , ()=>{
    console.log(`Example app listening on port ${port}`);
})

