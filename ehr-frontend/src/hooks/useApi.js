import { useState, useEffect, useCallback } from 'react';

/**
 * @param {Function} fetcher - async function that returns data
 * @param {Array} deps - dependencies to re‑run the fetcher (like useEffect)
 */
export const useApi = (fetcher, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, deps); 

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, loading, error, refetch: execute };
};