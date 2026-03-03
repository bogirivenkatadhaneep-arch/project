import { render, screen } from '@testing-library/react';
import CartSummary from '../components/CartSummary';

describe('CartSummary Component', () => {
  test('shows total items and total price correctly', () => {
    const cartItems = {
      1: { id: 1, name: 'Laptop', price: 50000, quantity: 2 },
      2: { id: 2, name: 'Mouse', price: 800, quantity: 1 }
    };

    render(
      <CartSummary
        cartItems={cartItems}
        onIncreaseQty={() => {}}
        onDecreaseQty={() => {}}
        onRemoveItem={() => {}}
      />
    );

    expect(screen.getByText('Cart Summary')).toBeInTheDocument();
    expect(screen.getByText('Total Items: 3')).toBeInTheDocument();
    expect(screen.getByText('Total Price: ₹100800')).toBeInTheDocument();
  });

  test('shows empty cart message', () => {
    render(
      <CartSummary
        cartItems={{}}
        onIncreaseQty={() => {}}
        onDecreaseQty={() => {}}
        onRemoveItem={() => {}}
      />
    );

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });
});