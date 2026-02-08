// import express from "express";
// import cors from "cors";

// const app= express();
// const PORT= 5009;

// app.use(cors(
//     {origin:"http://localhost:5174"}
// ));
// app.use(express.json());

// app.get("/", (req,res)=>{
//     res.send("server running")
// });


// app.get("/api/products",(req,res)=>{
//     res.json([
//        { id:1, name:"Laptop" ,price:50000},
//        {id:2,name:"Mobile",price:15000},
//        {id:3, name:"Headphone",price:3000}
//     ])
// });

// app.listen(PORT,()=>{
//     console.log(`server running at http://localhost:${PORT}`);
    
// });



import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
);
