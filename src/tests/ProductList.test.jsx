import { render, screen } from '@testing-library/react';
import ProductList from '../components/ProductList';

describe('ProductList Component', () => {
  const mockProducts = [
    { id: 1, name: 'Laptop', price: 50000, category: 'Electronics' },
    { id: 2, name: 'Mouse', price: 800, category: 'Accessories' }
  ];

  test('renders all products', () => {
    render(
      <ProductList
        products={mockProducts}
        onAddToCart={() => {}}
        searchTerm=""
        sortOrder="default"
        onSearchChange={() => {}}
        onSortChange={() => {}}
      />
    );

    expect(screen.getByText('Product List')).toBeInTheDocument();
    expect(screen.getByText('Laptop')).toBeInTheDocument();
    expect(screen.getByText('Mouse')).toBeInTheDocument();
  });

  test('shows fallback message when no products are available', () => {
    render(
      <ProductList
        products={[]}
        onAddToCart={() => {}}
        searchTerm=""
        sortOrder="default"
        onSearchChange={() => {}}
        onSortChange={() => {}}
      />
    );

    expect(screen.getByText('No products available.')).toBeInTheDocument();
  });
});