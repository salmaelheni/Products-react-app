import React from 'react';
import ProductList from '../features/products/ProductList';

const ProductsPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <ProductList />
    </div>
  );
};

export default ProductsPage;
