import React, {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export interface User {
  id: number;
  registration: string;
  email: string;
  name: string;
  balance: string | number;
  transactions: Transaction[];
}

enum TransactionType {
  WITHDRAW = "WITHDRAW",
  DEPOSIT = "DEPOSIT",
}

interface Transaction {
  id: number;
  userId: number;
  dateTime: string;
  value: number;
  transactionType: TransactionType;
  paymentMethod: string | null;
}

export interface UserContextData {
  user: User | null;
  updateUser: (user: User) => void;
  loadUser: () => void;
  logout: () => void;
  getUpdatedUser: () => void;
}

export interface ResponseLogin {
  id: number;
  name: string;
  email: string;
  balance: string;
  registration: string;
  transactions: Transaction[];
  token: string;
}

interface UserProviderProps {
  children: ReactNode;
}

export const UserContext = createContext<UserContextData>(
  {} as UserContextData,
);

export function UserProvider({ children }: UserProviderProps) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [balance, setBalance] = useState<string | number>(0);
  const [isLoadingUser, setIsLoadingUser] = useState(false);

  const updateUser = useCallback((user: User) => {
    setUser(user);
    setBalance(user.balance);
  }, []);

  const loadUser = useCallback(async () => {
    if (isLoadingUser) return;
    setIsLoadingUser(true);

    const token = await AsyncStorage.getItem("token");
    if (!token) {
      setIsLoadingUser(false);
      return;
    }

    try {
      const response = await fetch("http://10.1.110.55:3333/login/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        console.warn("Token expirado, redirecionando para login.");
        await AsyncStorage.removeItem("token");
        router.push("/Login");
        setIsLoadingUser(false);
        return;
      }

      if (!response.ok) {
        console.error("Erro ao carregar usuário");
        setIsLoadingUser(false);
        return;
      }

      const data: User = await response.json();
      updateUser(data);
      console.log("data", data);

      router.push("/Home");
    } catch (error) {
      console.error("Erro na requisição:", error);
    } finally {
      setIsLoadingUser(false);
    }
  }, []);

  const getUpdatedUser = useCallback(async () => {
    const token = await AsyncStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch("http://10.1.110.55:3333/login/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        console.warn("Token expirado, redirecionando para login.");
        await AsyncStorage.removeItem("token");
        router.push("/Login");
        return;
      }

      if (!response.ok) {
        console.error("Erro ao carregar usuário");
        return;
      }

      const data: User = await response.json();
      updateUser(data);
    } catch (error) {
      console.error("Erro na requisição:", error);
    }
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem("token");
    setUser(null);
    router.push("/Login");
  }, []);

  const contextValue = useMemo(
    () => ({ user, balance, updateUser, loadUser, logout, getUpdatedUser }),
    [user],
  );

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
}
