
import { useState, useEffect } from 'react';
import type { Product } from '../types';

export const useInventory = () => {
 
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('inventory');
    return saved ? JSON.parse(saved) : [];
  });

  
  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now(), 
    };
    setProducts([...products, newProduct]);
  };

  const updateQuantity = (id: number, delta: number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        
        const newQuantity = Math.max(0, p.quantity + delta);
        return { ...p, quantity: newQuantity };
      }
      return p;
    }));
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return { products, addProduct, updateQuantity, deleteProduct };
};