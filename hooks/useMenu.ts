import { useEffect, useState } from "react";

export interface Menu {
  id: number;
  food: Food[];
  dayOfWeekId: number;
  dayOfWeek: DayOfWeek;
}

export interface Food {
  id: number;
  name: string;
  calories: number;
}

export interface DayOfWeek {
  id: number;
  name: string;
}

export const useMenu = () => {
  const [menu, setMenu] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);

  async function fetchMenu() {
    setLoading(true);
    try {
      const response = await fetch("http://10.1.110.55:3333/menu");
      const data: Menu[] = await response.json();

      setMenu(data);
      setLoading(false);
    } catch (error) {
      console.error("Erro ao buscar os menus:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMenu();
  }, []);

  return { menu, setMenu, loading };
};
