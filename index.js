require ('dotenv').config();
const express = require('express');

const app = express();

const port = 4000;

app.get("/", function(req, res){
    res.send("hello world")
});

app.get("/obaid", function (req, res) {
  res.send("hello obaid");
});

app.get("/mohit", function (req, res) {
  res.send("<h1>plese login with username and passowrd</h1>");
});

app.listen(process.env.PORT, () =>{
    console.log(`listening port ${port}`);
    
})