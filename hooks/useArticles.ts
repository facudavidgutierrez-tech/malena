import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Article } from '../types/Article';
import { fetchArticles } from '../services/sheets';

const CACHE_KEY = 'malena_articles';
const CACHE_DATE_KEY = 'malena_last_updated';

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load from cache on mount
  useEffect(() => {
    (async () => {
      try {
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        const date = await AsyncStorage.getItem(CACHE_DATE_KEY);
        if (cached) {
          setArticles(JSON.parse(cached));
          setLastUpdated(date);
        }
      } catch {
        // cache read failure is non-fatal
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    setErrorMessage(null);
    try {
      const data = await fetchArticles();
      const now = new Date().toLocaleString('es-AR');
      setArticles(data);
      setLastUpdated(now);
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
      await AsyncStorage.setItem(CACHE_DATE_KEY, now);
    } catch (e: any) {
      setErrorMessage('No se pudo actualizar. Verificá tu conexión.');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const filteredArticles =
    query.length < 2
      ? []
      : articles.filter((a) =>
          a.nombre.toLowerCase().includes(query.toLowerCase())
        );

  return {
    articles,
    filteredArticles,
    query,
    setQuery,
    isLoading,
    isRefreshing,
    lastUpdated,
    refresh,
    errorMessage,
  };
}
