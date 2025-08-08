import { useState, useCallback } from 'react';

const useApiRequest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const makeRequest = useCallback(async (url, method = 'GET', formData = null) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const options = {
        method: method.toUpperCase(),
        credentials: 'include',
      };

      if (formData && method.toUpperCase() !== 'GET') {
        options.body = formData;
        // Don't set Content-Type - let the browser set it with the correct boundary
      }

      const response = await fetch(url, options);

      let responseData;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        throw responseData || new Error('Request failed');
      }

      setData(responseData);
      return responseData;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Convenience methods
  const get = useCallback((url) => makeRequest(url, 'GET'), [makeRequest]);
  const post = useCallback((url, formData) => makeRequest(url, 'POST', formData), [makeRequest]);
  const put = useCallback((url, formData) => makeRequest(url, 'PUT', formData), [makeRequest]);
  const del = useCallback((url) => makeRequest(url, 'DELETE'), [makeRequest]);

  return {
    loading,
    error,
    data,
    makeRequest,
    get,
    post,
    put,
    delete: del,
    reset: () => {
      setLoading(false);
      setError(null);
      setData(null);
    }
  };
};

export default useApiRequest;