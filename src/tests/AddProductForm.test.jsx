import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddProductForm from '../components/AddProductForm';

describe('AddProductForm Component', () => {
  test('updates input fields when user types', async () => {
    const user = userEvent.setup();

    render(<AddProductForm onAddProduct={() => {}} />);

    await user.type(screen.getByPlaceholderText('Enter product name'), 'Monitor');
    await user.type(screen.getByPlaceholderText('Enter product price'), '12000');
    await user.type(screen.getByPlaceholderText('Enter product category'), 'Electronics');

    expect(screen.getByPlaceholderText('Enter product name')).toHaveValue('Monitor');
    expect(screen.getByPlaceholderText('Enter product price')).toHaveValue(12000);
    expect(screen.getByPlaceholderText('Enter product category')).toHaveValue('Electronics');
  });

  test('submits form and calls onAddProduct', async () => {
    const user = userEvent.setup();
    const mockAddProduct = jest.fn();

    render(<AddProductForm onAddProduct={mockAddProduct} />);

    await user.type(screen.getByPlaceholderText('Enter product name'), 'Monitor');
    await user.type(screen.getByPlaceholderText('Enter product price'), '12000');
    await user.type(screen.getByPlaceholderText('Enter product category'), 'Electronics');
    await user.click(screen.getByRole('button', { name: /add product/i }));

    expect(mockAddProduct).toHaveBeenCalledTimes(1);
    expect(mockAddProduct).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Monitor',
        price: 12000,
        category: 'Electronics'
      })
    );
  });

  test('shows validation error for empty inputs', async () => {
    const user = userEvent.setup();

    render(<AddProductForm onAddProduct={() => {}} />);

    await user.click(screen.getByRole('button', { name: /add product/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('All fields are required.');
  });
});