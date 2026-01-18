import React from 'react';
import type { Product } from '../types/Product';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="border p-4 rounded shadow flex flex-col h-full">
    <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain mb-2"
    />
    <h3 className="font-bold mb-2">{product.title}</h3>
    <p className="mt-auto">${product.price}</p>
    </div>
  );
};

export default ProductCard;
