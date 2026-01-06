import { useState,useEffect } from "react";
import axios from "axios";

function App(){
  const [products,setProducts]=useState([]);

  useEffect(()=>{
    fetchProducts();
  },[]);


  const fetchProducts= async ()=>{

    const res= await axios.get("http://localhost:5009/api/products");
    console.log("connected");
    
    setProducts(res.data);
  };


return(
  <div>
    <h1>Products</h1>


    {products.map((item)=>(
      <div key={item.id}>
      <h3>{item.name}</h3>
      <p>{item.price}</p>
      </div>
    ))}
  </div>
)
};

export default App;