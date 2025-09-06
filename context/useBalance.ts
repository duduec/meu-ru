import { useContext } from "react";
import { BalanceContext, BalanceContextData } from "./BalanceContext";

export const useBalance = (): BalanceContextData => {
  const context = useContext(BalanceContext);
  if (!context) {
    throw new Error("useBalance deve ser usado dentro de um BalanceProvider");
  }
  return context;
};
