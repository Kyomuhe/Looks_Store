import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import mockLooks from '../data/mockLooks';
import mockCollections from '../data/mockCollections';

// In-memory store for looks/collections, exposed through a Context so every
// screen reads and writes through the same hook instead of touching mock
// data directly. This is the one place to swap for real API calls later.
const LooksContext = createContext(null);

let nextLookId = mockLooks.length + 1;
let nextCollectionId = 1;

export function LooksProvider({ children }) {
  const [looks, setLooks] = useState(mockLooks);
  const [collections, setCollections] = useState(mockCollections);

  const addLook = useCallback((look) => {
    const newLook = {
      id: String(nextLookId++),
      date: new Date().toISOString().split('T')[0],
      collectionId: null,
      ...look,
    };
    setLooks((prev) => [newLook, ...prev]);
    return newLook;
  }, []);

  const updateLook = useCallback((id, changes) => {
    setLooks((prev) => prev.map((look) => (look.id === id ? { ...look, ...changes } : look)));
  }, []);

  const removeLook = useCallback((id) => {
    setLooks((prev) => prev.filter((look) => look.id !== id));
  }, []);

  const addCollection = useCallback((name) => {
    const newCollection = { id: `collection-${nextCollectionId++}`, name, cover: null };
    setCollections((prev) => [...prev, newCollection]);
    return newCollection;
  }, []);

  const getLook = useCallback((id) => looks.find((look) => look.id === id), [looks]);
  const getCollection = useCallback(
    (id) => collections.find((collection) => collection.id === id),
    [collections]
  );
  const getLooksByCollection = useCallback(
    (id) => looks.filter((look) => look.collectionId === id),
    [looks]
  );

  const value = useMemo(
    () => ({
      looks,
      collections,
      addLook,
      updateLook,
      removeLook,
      addCollection,
      getLook,
      getCollection,
      getLooksByCollection,
    }),
    [
      looks,
      collections,
      addLook,
      updateLook,
      removeLook,
      addCollection,
      getLook,
      getCollection,
      getLooksByCollection,
    ]
  );

  return <LooksContext.Provider value={value}>{children}</LooksContext.Provider>;
}

export function useLooksStore() {
  const ctx = useContext(LooksContext);
  if (!ctx) {
    throw new Error('useLooksStore must be used within a LooksProvider');
  }
  return ctx;
}
