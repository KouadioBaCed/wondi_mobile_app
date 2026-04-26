import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

export type PaymentKind = 'visa' | 'mastercard' | 'momo';

export type PaymentMethod = {
  id: string;
  kind: PaymentKind;
  type: string;
  last4: string;
  holder?: string;
  default?: boolean;
};

type Ctx = {
  items: PaymentMethod[];
  add: (m: Omit<PaymentMethod, 'id'>) => string;
  update: (id: string, patch: Partial<Omit<PaymentMethod, 'id'>>) => void;
  remove: (id: string) => void;
  setDefault: (id: string) => void;
  getById: (id: string) => PaymentMethod | undefined;
};

const PaymentContext = createContext<Ctx | undefined>(undefined);

const SEED: PaymentMethod[] = [
  { id: '1', kind: 'visa', type: 'Visa', last4: '1234', holder: 'Jean Dupont', default: true },
  { id: '2', kind: 'momo', type: 'Mobile Money', last4: '6789', holder: 'Jean Dupont' },
];

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PaymentMethod[]>(SEED);

  const add = useCallback((m: Omit<PaymentMethod, 'id'>) => {
    const id = Date.now().toString(36);
    setItems((prev) => {
      const next = [...prev, { ...m, id }];
      if (m.default) {
        return next.map((x) => ({ ...x, default: x.id === id }));
      }
      if (next.length === 1) return next.map((x) => ({ ...x, default: true }));
      return next;
    });
    return id;
  }, []);

  const update = useCallback((id: string, patch: Partial<Omit<PaymentMethod, 'id'>>) => {
    setItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => {
      const removed = prev.find((m) => m.id === id);
      const next = prev.filter((m) => m.id !== id);
      if (removed?.default && next.length > 0) {
        next[0] = { ...next[0], default: true };
      }
      return next;
    });
  }, []);

  const setDefault = useCallback((id: string) => {
    setItems((prev) => prev.map((m) => ({ ...m, default: m.id === id })));
  }, []);

  const getById = useCallback(
    (id: string) => items.find((m) => m.id === id),
    [items],
  );

  const value = useMemo(
    () => ({ items, add, update, remove, setDefault, getById }),
    [items, add, update, remove, setDefault, getById],
  );

  return <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>;
}

export function usePayments() {
  const ctx = useContext(PaymentContext);
  if (!ctx) throw new Error('usePayments must be used inside PaymentProvider');
  return ctx;
}
