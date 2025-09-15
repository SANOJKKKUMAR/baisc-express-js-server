const express = require('express');

const app = express();
app.get('/',(req,res)=>{
    res.send("this  is home page" + req.query.name);
})
app.get('/about',(req,res)=>{
    res.send("this is about page");
})
app.get('/contact',(req,res)=>{
    res.end("this is contact page");
})

app.listen(3000,()=>{
    console.log("server is listin to http//localhost3000");
})