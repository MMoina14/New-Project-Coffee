import AddProductForm from "../components/AddProductForm";

export default function AddProductPage() {
  const handleAddProduct = (product) => {
    console.log("New Product:", product);
   
  };

  return (
    <div>
      <h2>Add a New Product</h2>
      <AddProductForm onAdd={handleAddProduct} />
    </div>
  );
}
