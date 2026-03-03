import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App Integration Tests', () => {
  test('adds same product twice and updates quantity correctly', async () => {
    const user = userEvent.setup();

    render(<App />);

    const addLaptopButton = screen.getByRole('button', { name: /add laptop to cart/i });

    await user.click(addLaptopButton);
    await user.click(addLaptopButton);

    expect(screen.getByText('Total Items: 2')).toBeInTheDocument();
    expect(screen.getByText('Total Price: ₹100000')).toBeInTheDocument();
  });

  test('adds a new product through form and displays it in the product list', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByPlaceholderText('Enter product name'), 'Monitor');
    await user.type(screen.getByPlaceholderText('Enter product price'), '12000');
    await user.type(screen.getByPlaceholderText('Enter product category'), 'Electronics');
    await user.click(screen.getByRole('button', { name: /add product/i }));

    expect(screen.getByText('Monitor')).toBeInTheDocument();
    expect(screen.getByText('Price: ₹12000')).toBeInTheDocument();
  });

  test('search filters the products correctly', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /search products/i }), 'mouse');

    expect(screen.getByText('Mouse')).toBeInTheDocument();
    expect(screen.queryByText('Laptop')).not.toBeInTheDocument();
  });

  test('remove button removes cart item', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /add laptop to cart/i }));
    await user.click(screen.getByRole('button', { name: /remove laptop/i }));

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  test('increase and decrease quantity work correctly', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /add mouse to cart/i }));

    await user.click(screen.getByRole('button', { name: /increase quantity of mouse/i }));
    expect(screen.getByText('Total Items: 2')).toBeInTheDocument();
    expect(screen.getByText('Total Price: ₹1600')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /decrease quantity of mouse/i }));
    expect(screen.getByText('Total Items: 1')).toBeInTheDocument();
    expect(screen.getByText('Total Price: ₹800')).toBeInTheDocument();
  });
});