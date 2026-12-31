import React, { ComponentProps, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

type FeatherName = ComponentProps<typeof Feather>["name"];

interface MenuRoute {
  icon: FeatherName;
  label: string;
  href: "/Account" | "/password" | "/budgeting" | "/goals" | "/cards" | "/progress" | "/transaction" | "/logout";
  danger?: boolean;
}

const FINANCE_LINKS: MenuRoute[] = [
  { icon: "pie-chart", label: "Category Budgets & Alerts", href: "/budgeting" },
  { icon: "target", label: "Savings Goals", href: "/goals" },
  { icon: "credit-card", label: "Manage Cards", href: "/cards" },
  { icon: "trending-up", label: "Financial Progress", href: "/progress" },
  { icon: "list", label: "Transaction History", href: "/transaction" },
];

const ACCOUNT_LINKS: MenuRoute[] = [
  { icon: "user", label: "Account Preferences", href: "/Account" },
  { icon: "lock", label: "Password & Security", href: "/password" },
  { icon: "log-out", label: "Sign Out", href: "/logout", danger: true },
];

export default function MoreScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode, theme } = useTheme();
  const { profile } = useFinance();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const renderLinkRow = (item: MenuRoute, isLast: boolean) => (
    <TouchableOpacity
      key={item.href}
      onPress={() => router.push(item.href)}
      activeOpacity={0.78}
      style={[
        styles.row,
        {
          borderBottomColor: theme.border,
          borderBottomWidth: isLast ? 0 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.rowIconWrap,
          { backgroundColor: item.danger ? theme.dangerSoft : theme.border },
        ]}
      >
        <Feather
          name={item.icon}
          size={16}
          color={item.danger ? theme.dangerText : theme.accent}
        />
      </View>
      <Text
        style={[
          styles.rowLabel,
          { color: item.danger ? theme.dangerText : theme.textSecondary },
        ]}
      >
        {item.label}
      </Text>
      <Feather name="chevron-right" size={18} color={theme.muted} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: theme.accent }]}>PREFERENCES</Text>
          <Text style={[styles.title, { color: theme.text }]}>Settings &amp; Hub</Text>
        </View>

        {/* Profile Card */}
        <TouchableOpacity
          onPress={() => router.push("/Account")}
          activeOpacity={0.85}
          style={[
            styles.profileCard,
            { backgroundColor: theme.surface, borderColor: theme.accentBorder },
          ]}
        >
          <View
            style={[
              styles.avatar,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.accentBorder },
            ]}
          >
            <Text style={[styles.avatarText, { color: theme.accent }]}>{profile.initials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: theme.text }]}>{profile.name}</Text>
            <Text style={[styles.profileEmail, { color: theme.subtext }]}>{profile.email}</Text>
          </View>
          <Feather name="chevron-right" size={18} color={theme.accent} />
        </TouchableOpacity>

        {/* Appearance & Toggles */}
        <Text style={[styles.sectionLabel, { color: theme.muted }]}>DISPLAY &amp; SECURITY</Text>
        <View
          style={[
            styles.groupCard,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <View style={[styles.row, { borderBottomColor: theme.border, borderBottomWidth: 1 }]}>
            <View style={[styles.rowIconWrap, { backgroundColor: theme.border }]}>
              <Feather
                name={isDarkMode ? "moon" : "sun"}
                size={16}
                color={theme.accent}
              />
            </View>
            <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>
              {isDarkMode ? "Dark Mode (Midnight Slate)" : "Light Mode"}
            </Text>
            <Switch
              value={isDarkMode}
              onValueChange={toggleDarkMode}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={isDarkMode ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View style={[styles.row, { borderBottomColor: theme.border, borderBottomWidth: 1 }]}>
            <View style={[styles.rowIconWrap, { backgroundColor: theme.border }]}>
              <Feather name="bell" size={16} color={theme.secondary} />
            </View>
            <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>
              Budget Notifications
            </Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={notificationsEnabled ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            <View style={[styles.rowIconWrap, { backgroundColor: theme.border }]}>
              <Feather name="shield" size={16} color={theme.secondary} />
            </View>
            <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>
              Two-Factor Authentication
            </Text>
            <Switch
              value={twoFactorEnabled}
              onValueChange={setTwoFactorEnabled}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={twoFactorEnabled ? theme.accentInk : theme.switchThumbOff}
            />
          </View>
        </View>

        {/* Finance Modules */}
        <Text style={[styles.sectionLabel, { color: theme.muted }]}>FINANCE TOOLS</Text>
        <View
          style={[
            styles.groupCard,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          {FINANCE_LINKS.map((item, idx) =>
            renderLinkRow(item, idx === FINANCE_LINKS.length - 1)
          )}
        </View>

        {/* Account */}
        <Text style={[styles.sectionLabel, { color: theme.muted }]}>ACCOUNT</Text>
        <View
          style={[
            styles.groupCard,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          {ACCOUNT_LINKS.map((item, idx) =>
            renderLinkRow(item, idx === ACCOUNT_LINKS.length - 1)
          )}
        </View>
      </ScrollView>

      <NavBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 118,
  },
  header: { marginBottom: 18 },
  eyebrow: { fontFamily: Fonts.mono, fontSize: 11, letterSpacing: 1.6, marginBottom: 3 },
  title: { fontSize: 28, fontWeight: "800", letterSpacing: -0.6 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    marginBottom: 22,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.2,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 16, fontWeight: "800" },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: "800", marginBottom: 2 },
  profileEmail: { fontFamily: Fonts.mono, fontSize: 11 },
  sectionLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  groupCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    gap: 12,
  },
  rowIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: "600",
  },
});
