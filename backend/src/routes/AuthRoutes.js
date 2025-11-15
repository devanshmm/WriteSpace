const express = require('express'); 
const  app = express(); 
app.use (express.json());
const{z} = require('zod');

/////testttt//////
 const router = express.Router(); 
 router.get("/test", (req, res)=>{
    res.send('Test route');
 })
///////////////////////////
const userSchema = z.object({
    name:  z.string(), 
    email: z.string().email(),
    password: z.string(),

})
router.post('/reg', (req, res)=>{
    const parsed = userSchema.safeParse(req.body);

    if(!parsed.success){
    return res.status(404).json({
            msg: "somethings wrong "
    })
    }
    return res.status(200).json({
    msg : "OK H BAHI  "  
    })
})
 
 module.exports= router;
 
