import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface FavoritesContextType {
  favorites: number[];
  isFavorite: (movieId: number) => boolean;
  toggleFavorite: (movieId: number) => void;
  addFavorite: (movieId: number) => void;
  removeFavorite: (movieId: number) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (error) {
        console.error('Error parsing favorites from localStorage:', error);
        setFavorites([]);
      }
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites to localStorage:', error);
    }
  }, [favorites]);

  const isFavorite = (movieId: number): boolean => {
    return favorites.includes(movieId);
  };

  const toggleFavorite = (movieId: number): void => {
    if (isFavorite(movieId)) {
      removeFavorite(movieId);
    } else {
      addFavorite(movieId);
    }
  };

  const addFavorite = (movieId: number): void => {
    if (!isFavorite(movieId)) {
      setFavorites(prev => [...prev, movieId]);
    }
  };

  const removeFavorite = (movieId: number): void => {
    setFavorites(prev => prev.filter(id => id !== movieId));
  };

  const clearFavorites = (): void => {
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      isFavorite,
      toggleFavorite,
      addFavorite,
      removeFavorite,
      clearFavorites
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export { FavoritesContext };