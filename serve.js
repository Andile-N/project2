const express=require('express');
const app=express();


app.use((req,res, next)=>{
  console.log("Someone made a request");
  next();
});


app.use(express.json());

app.post('/user', (req, res)=>{
    res.json(user: req.body);

});


app.get('/user/:id', (req, res)=>{
     res.send("User "+res.req.params.id+" profile");
});


app.get('/', (req, res)=>{
  res.send("My Week 2 API");
});

app.get('/error', (req, res)=>{
    res.status(400);
    res.send("Missing Data");
});

app.listen(PORT, ()=>{
  console.log("Server running on port 3000");
});