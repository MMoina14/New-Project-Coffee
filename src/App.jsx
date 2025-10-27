import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductCard from "./components/ProductCard";
import AddProductForm from "./components/AddProductForm";
import LandingPage from "./pages/LandingPage.jsx";

export default function App() {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => setProducts([...products, product]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/products"
          element={
            <div style={{ padding: "2rem" }}>
              <h1>Product Showcase</h1>
              <AddProductForm onAdd={addProduct} />
              {products.length === 0 && <p>No products added yet.</p>}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                {products.map((p, index) => (
                  <ProductCard key={index} name={p.name} price={p.price} />
                ))}
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
