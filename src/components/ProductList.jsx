import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart, searchTerm, sortOrder, onSearchChange, onSortChange }) {
  return (
    <section className="product-list">
      <div className="section-header">
        <h2>Product List</h2>

        <div className="toolbar">
          <input
            type="text"
            placeholder="Search products"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
          />

          <select
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Sort By</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
            <option value="name-a-z">Name: A to Z</option>
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="empty-state">No products available.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;