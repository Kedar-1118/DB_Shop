import { useState, useEffect } from 'react';
import { getProducts } from '../services/productService';

export function useProducts(params = {}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async (queryParams) => {
    setLoading(true);
    try {
      const res = await getProducts(queryParams || params);
      setProducts(res.data.products);
      setTotal(res.data.total);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [JSON.stringify(params)]);

  return { products, total, loading, error, refetch: fetchProducts };
}
