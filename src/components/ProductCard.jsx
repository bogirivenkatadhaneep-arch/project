function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card" data-testid={`product-card-${product.id}`}>
      <div className="product-card__content">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">Price: ₹{product.price}</p>
      </div>

      <button
        type="button"
        onClick={() => onAddToCart(product)}
        aria-label={`Add ${product.name} to cart`}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;