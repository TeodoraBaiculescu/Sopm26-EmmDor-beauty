import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { allProducts, type Product } from '@/data/products';

const CART_KEY = 'emmdor:cart';
const FAVORITES_KEY = 'emmdor:favorites';

export type CartLine = {
  id: number;
  qty: number;
  shade: string | null;
};

export type CartItem = CartLine & {
  product: Product;
  lineId: string;
};

type ToastState = { id: number; text: string } | null;

type StoreValue = {
  hydrated: boolean;
  cart: CartLine[];
  cartItems: CartItem[];
  cartCount: number;
  favorites: number[];
  favoriteProducts: Product[];
  toast: ToastState;
  addToCart: (id: number, shade?: string | null) => void;
  updateCartQty: (line: CartLine, delta: number) => void;
  removeFromCart: (line: CartLine) => void;
  toggleFavorite: (id: number) => void;
  placeOrder: () => void;
  showToast: (text: string) => void;
  dismissToast: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  // Citim datele salvate o singură dată, la pornire.
  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const [storedCart, storedFavorites] = await Promise.all([
          AsyncStorage.getItem(CART_KEY),
          AsyncStorage.getItem(FAVORITES_KEY),
        ]);
        if (!active) return;
        if (storedCart) setCart(JSON.parse(storedCart));
        if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
      } catch {
        // Ignorăm erorile de storage.
      } finally {
        if (active) setHydrated(true);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Persistăm doar după ce datele inițiale au fost încărcate.
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(CART_KEY, JSON.stringify(cart)).catch(() => {});
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)).catch(() => {});
  }, [favorites, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback(
    (id: number, shade: string | null = null) => {
      const product = allProducts.find((item) => item.id === id);
      if (!product) return;

      setCart((current) => {
        const existing = current.find(
          (line) => line.id === id && (line.shade || null) === (shade || null)
        );

        if (existing) {
          return current.map((line) =>
            line === existing ? { ...line, qty: line.qty + 1 } : line
          );
        }

        return [...current, { id, qty: 1, shade: shade || null }];
      });

      showToast(`„${product.name}” a fost adăugat în coș.`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((line: CartLine, delta: number) => {
    setCart((current) =>
      current.map((item) => {
        if (item.id !== line.id || (item.shade || null) !== (line.shade || null)) {
          return item;
        }
        return { ...item, qty: Math.max(1, item.qty + delta) };
      })
    );
  }, []);

  const removeFromCart = useCallback((line: CartLine) => {
    setCart((current) =>
      current.filter(
        (item) => !(item.id === line.id && (item.shade || null) === (line.shade || null))
      )
    );
  }, []);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id]
    );
  }, []);

  const placeOrder = useCallback(() => {
    setCart([]);
  }, []);

  const cartItems = useMemo<CartItem[]>(
    () =>
      cart
        .map((line) => {
          const product = allProducts.find((item) => item.id === line.id);
          if (!product) return null;
          return {
            ...line,
            product,
            lineId: `${line.id}::${line.shade || ''}`,
          };
        })
        .filter((line): line is CartItem => Boolean(line)),
    [cart]
  );

  const favoriteProducts = useMemo<Product[]>(
    () =>
      favorites
        .map((id) => allProducts.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product)),
    [favorites]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, line) => sum + line.qty, 0),
    [cartItems]
  );

  const value = useMemo<StoreValue>(
    () => ({
      hydrated,
      cart,
      cartItems,
      cartCount,
      favorites,
      favoriteProducts,
      toast,
      addToCart,
      updateCartQty,
      removeFromCart,
      toggleFavorite,
      placeOrder,
      showToast,
      dismissToast,
    }),
    [
      hydrated,
      cart,
      cartItems,
      cartCount,
      favorites,
      favoriteProducts,
      toast,
      addToCart,
      updateCartQty,
      removeFromCart,
      toggleFavorite,
      placeOrder,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore trebuie folosit în interiorul <StoreProvider>');
  }
  return context;
}
