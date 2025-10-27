import { useState, useEffect } from "react";
import { fetchProducts } from "../api";

export const useFetchData = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = async () => {
    setLoading(true);
    const data = await fetchProducts();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return { products, setProducts, loading, refresh: getProducts };
};
