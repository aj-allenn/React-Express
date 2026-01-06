import express from "express";
import cors from "cors";

const app= express();
const PORT= 5009;

app.use(cors(
    {origin:"http://localhost:5174"}
));
app.use(express.json());

app.get("/", (req,res)=>{
    res.send("server running")
});


app.get("/api/products",(req,res)=>{
    res.json([
       { id:1, name:"Laptop" ,price:50000},
       {id:2,name:"Mobile",price:15000},
       {id:3, name:"Headphone",price:3000}
    ])
});

app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
    
});