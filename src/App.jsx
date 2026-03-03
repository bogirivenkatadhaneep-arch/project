import { useMemo, useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';
import AddProductForm from './components/AddProductForm';
import initialProducts from './data/products';

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cartItems, setCartItems] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev[product.id];

      if (existing) {
        return {
          ...prev,
          [product.id]: {
            ...existing,
            quantity: existing.quantity + 1
          }
        };
      }

      return {
        ...prev,
        [product.id]: {
          ...product,
          quantity: 1
        }
      };
    });
  };

  const handleIncreaseQty = (id) => {
    setCartItems((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        quantity: prev[id].quantity + 1
      }
    }));
  };

  const handleDecreaseQty = (id) => {
    setCartItems((prev) => {
      const item = prev[id];

      if (item.quantity === 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return {
        ...prev,
        [id]: {
          ...item,
          quantity: item.quantity - 1
        }
      };
    });
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
  };

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sorted = [...filtered];

    if (sortOrder === 'low-to-high') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-to-low') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'name-a-z') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [products, searchTerm, sortOrder]);

  return (
    <main className="app-container">
      <header className="hero">
        <h1>React Testing Demo Store</h1>
        <p>Unit and Integration Testing with Jest and React Testing Library</p>
      </header>

      <AddProductForm onAddProduct={handleAddProduct} />

      <ProductList
        products={filteredAndSortedProducts}
        onAddToCart={handleAddToCart}
        searchTerm={searchTerm}
        sortOrder={sortOrder}
        onSearchChange={setSearchTerm}
        onSortChange={setSortOrder}
      />

      <CartSummary
        cartItems={cartItems}
        onIncreaseQty={handleIncreaseQty}
        onDecreaseQty={handleDecreaseQty}
        onRemoveItem={handleRemoveItem}
      />
    </main>
  );
}

export default App;