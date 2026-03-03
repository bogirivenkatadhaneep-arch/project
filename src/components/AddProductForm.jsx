import { useState } from 'react';

function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !price.trim() || !category.trim()) {
      setError('All fields are required.');
      return;
    }

    if (Number(price) <= 0) {
      setError('Price must be greater than zero.');
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      category: category.trim()
    };

    onAddProduct(newProduct);

    setName('');
    setPrice('');
    setCategory('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>Add Product</h2>

      {error && <p className="form-error" role="alert">{error}</p>}

      <input
        type="text"
        placeholder="Enter product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label="Product name"
      />

      <input
        type="number"
        placeholder="Enter product price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        aria-label="Product price"
      />

      <input
        type="text"
        placeholder="Enter product category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Product category"
      />

      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProductForm;