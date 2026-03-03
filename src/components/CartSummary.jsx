function CartSummary({ cartItems, onIncreaseQty, onDecreaseQty, onRemoveItem }) {
  const cartEntries = Object.values(cartItems);

  const totalItems = cartEntries.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartEntries.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-summary">
      <h2>Cart Summary</h2>

      {cartEntries.length === 0 ? (
        <p className="empty-state">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartEntries.map((item) => (
              <li key={item.id} className="cart-item">
                <div>
                  <strong>{item.name}</strong>
                  <p>₹{item.price} × {item.quantity}</p>
                </div>

                <div className="cart-actions">
                  <button type="button" onClick={() => onDecreaseQty(item.id)} aria-label={`Decrease quantity of ${item.name}`}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => onIncreaseQty(item.id)} aria-label={`Increase quantity of ${item.name}`}>
                    +
                  </button>
                  <button type="button" onClick={() => onRemoveItem(item.id)} aria-label={`Remove ${item.name}`}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-totals">
            <p>Total Items: {totalItems}</p>
            <p>Total Price: ₹{totalPrice}</p>
          </div>
        </>
      )}
    </section>
  );
}

export default CartSummary;