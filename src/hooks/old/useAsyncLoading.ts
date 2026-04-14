import { useState, useCallback } from 'react';
import { useLoading } from '../../contexts/old/LoadingContext';

interface UseAsyncLoadingOptions {
  loadingMessage?: string;
  showGlobalLoading?: boolean;
}

export const useAsyncLoading = <T,>(
  asyncFunction: () => Promise<T>,
  options: UseAsyncLoadingOptions = {}
) => {
  const { loadingMessage = 'Loading...', showGlobalLoading = true } = options;
  const { showPageLoading, hidePageLoading } = useLoading();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (showGlobalLoading) {
        showPageLoading(loadingMessage);
      }

      const result = await asyncFunction();
      setData(result);
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An error occurred');
      setError(error);
      throw error;
    } finally {
      setIsLoading(false);
      if (showGlobalLoading) {
        hidePageLoading();
      }
    }
  }, [asyncFunction, loadingMessage, showGlobalLoading, showPageLoading, hidePageLoading]);

  return {
    execute,
    isLoading,
    error,
    data,
    reset: useCallback(() => {
      setData(null);
      setError(null);
      setIsLoading(false);
    }, [])
  };
};
