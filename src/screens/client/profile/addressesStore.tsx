import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

export type AddressKind = 'home' | 'work' | 'other';

export type Address = {
  id: string;
  label: string;
  address: string;
  kind: AddressKind;
};

type Ctx = {
  items: Address[];
  add: (a: Omit<Address, 'id'>) => string;
  update: (id: string, patch: Partial<Omit<Address, 'id'>>) => void;
  remove: (id: string) => void;
  getById: (id: string) => Address | undefined;
};

const AddressesContext = createContext<Ctx | undefined>(undefined);

const SEED: Address[] = [
  { id: '1', label: 'Maison', address: 'Cocody Riviera 3, Abidjan', kind: 'home' },
  { id: '2', label: 'Bureau', address: 'Plateau, Rue du Commerce, Abidjan', kind: 'work' },
];

export function AddressesProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Address[]>(SEED);

  const add = useCallback((a: Omit<Address, 'id'>) => {
    const id = Date.now().toString(36);
    setItems((prev) => [...prev, { ...a, id }]);
    return id;
  }, []);

  const update = useCallback((id: string, patch: Partial<Omit<Address, 'id'>>) => {
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const getById = useCallback(
    (id: string) => items.find((a) => a.id === id),
    [items],
  );

  const value = useMemo(
    () => ({ items, add, update, remove, getById }),
    [items, add, update, remove, getById],
  );

  return (
    <AddressesContext.Provider value={value}>{children}</AddressesContext.Provider>
  );
}

export function useAddresses() {
  const ctx = useContext(AddressesContext);
  if (!ctx) throw new Error('useAddresses must be used inside AddressesProvider');
  return ctx;
}
