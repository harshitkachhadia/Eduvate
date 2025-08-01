const express = require("express");

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());

// Route Handlers
app.post("/user/signup",(req,res) => {});
app.post("/user/signin",(req,res)=> {});

app.get("user/purchases",(req,res)=>{

});

app.post("/course/purchase",(req,res) => {

})
app.get("courses",(req,res)=>{})

app.listen(PORT,() => console.log(`Server started on PORT:${PORT}`))
