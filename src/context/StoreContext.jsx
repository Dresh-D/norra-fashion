import { createContext, useContext, useState } from 'react';

// One context for everything store-related: bag, drawer/modal toggles.
const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  // Each bag item: { id, name, color, qty, price, image }
  // Items with the same id+color get consolidated (qty incremented).
  const [bag, setBag] = useState([]);

  // Drawer / modal open flags
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null); // { title, body } or null

  const addToBag = (item) => {
    setBag((prev) => {
      const idx = prev.findIndex(
        (b) => b.id === item.id && b.color === item.color,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + (item.qty || 1) };
        return next;
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });
    // Auto-open the cart so the user sees what was added
    setCartOpen(true);
  };

  const removeFromBag = (id, color) => {
    setBag((prev) => prev.filter((b) => !(b.id === id && b.color === color)));
  };

  const updateQty = (id, color, qty) => {
    setBag((prev) =>
      prev.map((b) =>
        b.id === id && b.color === color ? { ...b, qty: Math.max(1, qty) } : b,
      ),
    );
  };

  const bagCount = bag.reduce((sum, b) => sum + b.qty, 0);
  const bagTotal = bag.reduce((sum, b) => sum + b.price * b.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        bag,
        bagCount,
        bagTotal,
        addToBag,
        removeFromBag,
        updateQty,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        accountOpen,
        setAccountOpen,
        infoModal,
        setInfoModal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be inside <StoreProvider>');
  return ctx;
}
