import React, { createContext, useState, useCallback, useMemo } from "react";

export interface BalanceContextData {
  balance: number;
  addBalance: (
    userId: number,
    amount: number,
    paymentMethod: string,
  ) => Promise<void>;
  debitBalance: (
    userId: number,
    amount: number,
    paymentMethod: string,
  ) => Promise<void>;
}

export const BalanceContext = createContext<BalanceContextData | undefined>(
  undefined,
);

export const BalanceProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [balance, setBalance] = useState<number>(0);

  const addBalance = useCallback(
    async (userId: number, amount: number, paymentMethod: string) => {
      try {
        const response = await fetch(
          "http://10.1.110.55:3333/transaction/add-balance",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId,
              amount,
              paymentMethod,
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        setBalance(data.user.balance); // Atualiza o saldo com o valor retornado pela API
        setBalance(data.user.balance); // Atualiza o saldo com o valor retornado pela API
      } catch (error) {
        console.error("Erro ao adicionar saldo:", error);
      }
    },
    [],
  );

  const debitBalance = useCallback(
    async (userId: number, amount: number, paymentMethod: string) => {
      try {
        const response = await fetch(
          "http://10.1.110.55:3333/transaction/debit-balance",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId,
              amount,
              paymentMethod,
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        setBalance(data.balance); // Atualiza o saldo com o valor retornado pela API
      } catch (error) {
        console.error("Erro ao debitar saldo:", error);
      }
    },
    [],
  );

  const contextValue = useMemo(
    () => ({
      balance,
      addBalance,
      debitBalance,
    }),
    [balance, addBalance, debitBalance],
  );

  return (
    <BalanceContext.Provider value={contextValue}>
      {children}
    </BalanceContext.Provider>
  );
};
