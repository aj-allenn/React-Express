import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/products").then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map(p => (
        <div key={p._id}>
          <h4>{p.title}</h4>
          <p>₹{p.price}</p>
        </div>
      ))}
    </div>
  );
}
