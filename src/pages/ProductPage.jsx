import { useState } from "react";
import { useFetchData } from "../hooks/useFetchData";
import { updateProduct, deleteProduct } from "../api";
import SearchBar from "../components/SearchBar";

export default function ProductPage() {
  const { products, setProducts, loading, refresh } = useFetchData();
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState("");

  const handleUpdate = async (id) => {
    await updateProduct(id, { price: parseFloat(editPrice) });
    refresh();
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter((p) => p.id !== id));
  };

  const filteredProducts = products; 

  if (loading) return <p>Loading products...</p>;

  return (
    <div>
      <h1>Products</h1>
      <SearchBar products={products} setProducts={setProducts} />
      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> (${product.price.toFixed(2)})
            {editingId === product.id ? (
              <>
                <input
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
                <button onClick={() => handleUpdate(product.id)}>Save</button>
              </>
            ) : (
              <>
                <button onClick={() => {
                  setEditingId(product.id);
                  setEditPrice(product.price);
                }}>Edit</button>
                <button onClick={() => handleDelete(product.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
