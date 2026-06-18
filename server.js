const express=require('express');
const app=express();



const dotenv=require('dotenv')
dotenv.config();
const PORT=process.env.PORT;

app.use((req,res, next)=>{
  console.log("Someone made a request");
  next();
});


app.use(express.json());
app.use(express.json('public'));

app.post('/user', (req, res)=>{
  const{name, email}=req.body;
  if(!name || !email){
    return res.status(400).json({message:'Name and Email required'})
  }
    res.json({message:'Hello, '+name});
  
});


app.get('/user/:id', (req, res)=>{
     res.send("User "+res.req.params.id+" profile");
});


app.get('/', (req, res)=>{
  res.send("My Week 2 API");
});



app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`);
});