import * as SecureStore from "expo-secure-store";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { ApiError, clearCredentials, setCredentials } from "../api/apiClient";
import { getMyProfile, updateMyProfile, type Profil } from "../api/authApi";
import type { Salarie } from "../types/user.types";

const STORAGE_KEY = "credentials";

type AuthContextValue = {
  salarie: Salarie | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (profil: Profil) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [salarie, setSalarie] = useState<Salarie | null>(null);
  const [loading, setLoading] = useState(true);

  async function login(email: string, password: string) {
    setCredentials(email, password);
    try {
      const profile = await getMyProfile();
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify({ email, password }));
      setSalarie(profile);
    } catch (error) {
      clearCredentials();
      throw error;
    }
  }

  async function logout() {
    clearCredentials();
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    setSalarie(null);
  }

  async function updateProfile(profil: Profil) {
    setSalarie(await updateMyProfile(profil));
  }

  // Reconnexion automatique au demarrage
  useEffect(() => {
    async function restore() {
      try {
        const saved = await SecureStore.getItemAsync(STORAGE_KEY);
        if (saved) {
          const { email, password } = JSON.parse(saved);
          await login(email, password);
        }
      } catch (error) {
        // on efface seulement si le serveur refuse les identifiants
        if (error instanceof ApiError && error.status === 401) {
          await SecureStore.deleteItemAsync(STORAGE_KEY);
        }
      } finally {
        setLoading(false);
      }
    }
    restore();
  }, []);

  return (
    <AuthContext.Provider value={{ salarie, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit etre utilise dans AuthProvider");
  }
  return context;
}