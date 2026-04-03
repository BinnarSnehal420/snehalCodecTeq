import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [recommend, setRecommend] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data));

    axios
      .get("http://localhost:5000/api/recommend?category=electronics")
      .then((res) => setRecommend(res.data));
  }, []);

  return (
    <div>
      <h1>Products</h1>
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}

      <h2>Recommended</h2>
      {recommend.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}
