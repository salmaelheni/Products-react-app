import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import { getProducts } from './ProductsSlice';
import ProductCard from '../../components/ProductCard';
import type { Product } from '../../types/Product';

const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state: { products: any; }) => state.products);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="w-full px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
        ))}
        </div>
    </div>
  );
};

export default ProductList;
