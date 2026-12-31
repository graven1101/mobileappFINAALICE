import type { ComponentProps } from "react";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

interface NavBarProps {
  onAddPress?: () => void;
}

type FeatherName = ComponentProps<typeof Feather>["name"];

interface NavItem {
  label: string;
  href: "/home" | "/budgeting" | "/goals" | "/more";
  icon: FeatherName;
}

const LEFT_ITEMS: NavItem[] = [
  { label: "Home", href: "/home", icon: "home" },
  { label: "Budgets", href: "/budgeting", icon: "pie-chart" },
];

const RIGHT_ITEMS: NavItem[] = [
  { label: "Goals", href: "/goals", icon: "target" },
  { label: "More", href: "/more", icon: "sliders" },
];

export default function NavBar({ onAddPress }: NavBarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const renderItem = (item: NavItem) => {
    const active = pathname === item.href;
    return (
      <Pressable
        key={item.href}
        onPress={() => router.push(item.href)}
        style={styles.navItem}
        accessibilityRole="button"
        accessibilityLabel={item.label}
      >
        <View
          style={[
            styles.iconWrap,
            active && { backgroundColor: theme.accentSoft },
          ]}
        >
          <Feather
            name={item.icon}
            size={20}
            color={active ? theme.accent : theme.muted}
          />
        </View>
        <View
          style={[
            styles.activeDot,
            { backgroundColor: active ? theme.accent : "transparent" },
          ]}
        />
      </Pressable>
    );
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, 10) + 6 },
      ]}
    >
      <View
        style={[
          styles.dock,
          {
            backgroundColor: theme.surfaceElevated,
            borderColor: theme.borderStrong,
          },
        ]}
      >
        {LEFT_ITEMS.map(renderItem)}

        <Pressable
          onPress={() => (onAddPress ? onAddPress() : router.push("/add"))}
          style={({ pressed }) => [
            styles.fab,
            {
              backgroundColor: theme.accent,
              opacity: pressed ? 0.88 : 1,
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add transaction"
        >
          <Feather name="plus" size={24} color={theme.accentInk} />
        </Pressable>

        {RIGHT_ITEMS.map(renderItem)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 16,
    right: 16,
    alignItems: "center",
  },
  dock: {
    width: "100%",
    maxWidth: 448,
    height: 62,
    borderRadius: 31,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 10,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 14,
  },
  navItem: {
    flex: 1,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  iconWrap: {
    width: 40,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  fab: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
    shadowColor: "#a8ff5a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
});
