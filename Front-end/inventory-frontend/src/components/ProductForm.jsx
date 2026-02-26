import { useState, useEffect } from "react";

const ProductForm = ({ onSave, selectedProduct }) => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
  });

 
  useEffect(() => {
    if (selectedProduct) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProduct(selectedProduct);
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(product); 
    setProduct({ name: "", price: "", description: "" });
  };

  return (
    <div className="card p-3 mb-4">
      <h4>{product.id ? "Update Product" : "Add Product"}</h4>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary" type="submit">
          {product.id ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;