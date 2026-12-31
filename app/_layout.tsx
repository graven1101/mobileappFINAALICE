import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "../context/ThemeContext";
import { FinanceProvider } from "../context/FinanceContext";

function RootStack() {
  const { isDarkMode, theme } = useTheme();
  return (
    <>
      <StatusBar style={isDarkMode ? "light" : "dark"} backgroundColor={theme.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.background },
          animation: "fade",
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <FinanceProvider>
          <RootStack />
        </FinanceProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
