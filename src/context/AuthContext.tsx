import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

export type UserRole = 'client' | 'chauffeur';

export interface User {
  name: string;
  phone: string;
  role: UserRole;
  city?: string;
  vehicle?: string;
  licensePlate?: string;
  photo?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (phone: string, password: string, role: UserRole) => Promise<void>;
  register: (data: User & { password: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (patch: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = '@wondi/user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setUser(JSON.parse(raw));
      })
      .finally(() => setLoading(false));
  }, []);

  const persist = async (u: User | null) => {
    setUser(u);
    if (u) await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else await AsyncStorage.removeItem(STORAGE_KEY);
  };

  const login: AuthContextType['login'] = async (phone, password, role) => {
    if (!phone || !password) throw new Error('Téléphone et mot de passe requis');
    if (password.length < 4) throw new Error('Mot de passe invalide');
    await new Promise((r) => setTimeout(r, 500));
    await persist({ name: phone, phone, role });
  };

  const register: AuthContextType['register'] = async (data) => {
    if (data.password.length < 6) throw new Error('Mot de passe : 6 caractères minimum');
    await new Promise((r) => setTimeout(r, 600));
    const { password: _password, ...rest } = data;
    void _password;
    await persist(rest);
  };

  const logout = async () => persist(null);

  const updateUser: AuthContextType['updateUser'] = async (patch) => {
    if (!user) return;
    await persist({ ...user, ...patch });
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
