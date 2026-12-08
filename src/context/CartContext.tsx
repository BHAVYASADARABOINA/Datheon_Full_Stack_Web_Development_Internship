import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Product, ToastMessage, ToastVariant } from '../types';
import {
  calculateShipping as computeShipping,
  calculateSubtotal as computeSubtotal,
  calculateTax as computeTax,
  calculateTotal as computeTotal,
} from '../utils/cartUtils';

const CART_STORAGE_KEY = 'shopsphere_cart_items_v1';

interface CartContextValue {
  cartItems: CartItem[];
  totalItems: number;
  isCartOpen: boolean;
  toasts: ToastMessage[];
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  calculateSubtotal: () => number;
  calculateTax: () => number;
  calculateShipping: () => number;
  calculateTotal: () => number;
  showToast: (message: string, variant?: ToastVariant) => void;
  dismissToast: (id: string) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.id === 'number' &&
        typeof item.title === 'string' &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity >= 1
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(readStoredCart);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [cartItems]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      const safeQty = Math.max(1, Math.floor(quantity));
      setCartItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === product.id);
        if (existingIndex !== -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + safeQty,
          };
          return updated;
        }
        return [...prev, { ...product, quantity: safeQty }];
      });
      const shortTitle =
        product.title.length > 36
          ? `${product.title.slice(0, 36).trim()}…`
          : product.title;
      showToast(`Added ${safeQty > 1 ? `${safeQty} × ` : ''}"${shortTitle}" to your bag.`);
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: number) => {
      setCartItems((prev) => {
        const removed = prev.find((item) => item.id === productId);
        if (removed) {
          const shortTitle =
            removed.title.length > 32
              ? `${removed.title.slice(0, 32).trim()}…`
              : removed.title;
          showToast(`Removed "${shortTitle}" from your bag.`, 'info');
        }
        return prev.filter((item) => item.id !== productId);
      });
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: safeQuantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const subtotal = useMemo(() => computeSubtotal(cartItems), [cartItems]);
  const tax = useMemo(() => computeTax(subtotal), [subtotal]);
  const shipping = useMemo(() => computeShipping(subtotal), [subtotal]);
  const total = useMemo(
    () => computeTotal(subtotal, tax, shipping),
    [subtotal, tax, shipping]
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const calculateSubtotal = useCallback(() => subtotal, [subtotal]);
  const calculateTax = useCallback(() => tax, [tax]);
  const calculateShipping = useCallback(() => shipping, [shipping]);
  const calculateTotal = useCallback(() => total, [total]);

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      totalItems,
      isCartOpen,
      toasts,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      calculateSubtotal,
      calculateTax,
      calculateShipping,
      calculateTotal,
      showToast,
      dismissToast,
    }),
    [
      cartItems,
      totalItems,
      isCartOpen,
      toasts,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      calculateSubtotal,
      calculateTax,
      calculateShipping,
      calculateTotal,
      showToast,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
