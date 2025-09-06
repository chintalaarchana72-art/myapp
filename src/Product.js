import { use, useEffect, useState } from "react";

export function Product() {
    const [products,setProducts] = useState([]);
    useEffect(() =>{
        fetch("http://127.0.0.1:8000/api/product/")
        .then((res) => res.json())
        .then((data) => setProducts(data));
    }, []);
  return (
    <div>
        <h1>Products</h1>
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.name} - ${product.price}
                </li>
            ))}
        </ul>
    </div>
  );
}