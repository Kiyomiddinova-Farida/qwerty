import { memo, Suspense, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import { ThemeProvider } from '../theme/ThemeContext';
import { FavoritesProvider } from '../shared/context/FavoritesContext';
import { UserProvider } from '../shared/context/UserContext';

const client = new QueryClient({
  defaultOptions: {
    queries:{
      retry: 1
    }
  }
})

const AppProvider = ({children}:{children:ReactNode}) => {
  return (
    <BrowserRouter>
        <Provider store={store}>
            <QueryClientProvider client={client}>
                <ThemeProvider>
                  <UserProvider>
                    <FavoritesProvider>
                      <Suspense fallback={<div>Suspense Loading...</div>}>
                          {children}
                      </Suspense>
                    </FavoritesProvider>
                  </UserProvider>
                </ThemeProvider>
            </QueryClientProvider>
        </Provider>
    </BrowserRouter>
  );
};

export default memo(AppProvider);