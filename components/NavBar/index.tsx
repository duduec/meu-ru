import { theme } from "@/theme";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { IconHome } from "@/icons/IconHome";
import { IconMoney } from "@/icons/IconMoney";
import { IconPerson } from "@/icons/IconPerson";

type Active = "/Home" | "/Deposit" | "/Profile";

export default function NavBar() {
  const router = useRouter();
  const pathName = usePathname();
  const [active, setActive] = useState<Active>("/Home");

  useEffect(() => {
    setActive(pathName as Active);
  }, [pathName]);

  const push = (href: string) => {
    setActive(href as Active);
    router.push(href as any);
  };

  const navItems = [
    {
      href: "/Home",
      icon: IconHome,
      label: "Home",
    },
    {
      href: "/Deposit",
      icon: IconMoney,
      label: "Money",
    },
    {
      href: "/Profile",
      icon: IconPerson,
      label: "Profile",
    },
  ];

  return (
    <View style={styles.navBar}>
      {navItems.map(item => {
        const IconComponent = item.icon;

        return (
          <TouchableOpacity key={item.href} onPress={() => push(item.href)}>
            <IconComponent isSelected={active === item.href} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    borderRadius: 20,
    padding: 20,
    backgroundColor: theme.colors.darkBlue,
  },
});
