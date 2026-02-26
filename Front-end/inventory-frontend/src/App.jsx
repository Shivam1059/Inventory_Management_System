import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./services/productService";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    const response = await getAllProducts();
    setProducts(response.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSave = async (product) => {
    if (product.id) {
      await updateProduct(product.id, product);
      alert("Product updated successfully");
    } else {
      await createProduct(product);
      alert("Product created successfully");
    }
    fetchProducts();
    setSelectedProduct(null);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    alert("Product deleted successfully");
    fetchProducts();
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Inventory Management System</h2>
      <ProductForm onSave={handleSave} selectedProduct={selectedProduct} />
      <ProductList
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;