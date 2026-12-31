import React, { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { formatPeso, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

type FeatherName = React.ComponentProps<typeof Feather>["name"];

const QUICK_LINKS: { label: string; icon: FeatherName; href: "/budgeting" | "/goals" | "/cards" | "/transaction" }[] = [
  { label: "Budgets", icon: "pie-chart", href: "/budgeting" },
  { label: "Goals", icon: "target", href: "/goals" },
  { label: "Cards", icon: "credit-card", href: "/cards" },
  { label: "History", icon: "clock", href: "/transaction" },
];

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { monthlyLimit, totalSpent, transactions, weeklySpending, profile } = useFinance();

  const percentage = Math.min(100, Math.round((totalSpent / Math.max(1, monthlyLimit)) * 100));

  const progressAnim = useRef(new Animated.Value(0)).current;
  const barAnims = useRef(weeklySpending.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: percentage,
      duration: 950,
      useNativeDriver: false,
    }).start();
  }, [percentage, progressAnim]);

  useEffect(() => {
    Animated.stagger(
      90,
      barAnims.map((anim, idx) =>
        Animated.timing(anim, {
          toValue: weeklySpending[idx].barHeight,
          duration: 800,
          useNativeDriver: false,
        })
      )
    ).start();
  }, [barAnims, weeklySpending]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  const recentTransactions = transactions.slice(0, 5);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.subtext }]}>OVERVIEW</Text>
            <Text style={[styles.title, { color: theme.text }]}>My Budget</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/Account")}
            activeOpacity={0.8}
            style={[
              styles.avatarBadge,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.accentBorder,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Account profile"
          >
            <Text style={[styles.avatarText, { color: theme.accent }]}>{profile.initials}</Text>
          </TouchableOpacity>
        </View>

        {/* Monthly Budget Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <View style={styles.cardTopRow}>
            <Text style={[styles.cardLabel, { color: theme.subtext }]}>MONTHLY BUDGET</Text>
            <Text style={[styles.percentText, { color: theme.accent }]}>{percentage}%</Text>
          </View>

          <View style={styles.amountRow}>
            <View style={styles.amountGroup}>
              <Text style={[styles.heroAmount, { color: theme.text }]}>
                {formatPeso(totalSpent)}
              </Text>
              <Text style={[styles.limitAmount, { color: theme.muted }]}>
                / {formatPeso(monthlyLimit)}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => router.push("/addAThome")}
              style={[
                styles.editPill,
                { backgroundColor: theme.accentSoft, borderColor: theme.accentBorder },
              ]}
            >
              <Feather name="edit-2" size={12} color={theme.accent} />
              <Text style={[styles.editPillText, { color: theme.accent }]}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressWidth,
                  backgroundColor: percentage >= 95 ? theme.danger : theme.accent,
                },
              ]}
            />
          </View>
        </View>

        {/* Spending Trend Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <View style={styles.cardTopRow}>
            <Text style={[styles.cardLabel, { color: theme.subtext }]}>SPENDING TREND</Text>
            <Text style={[styles.trendTag, { color: theme.secondary }]}>4 WEEKS</Text>
          </View>

          <View style={styles.chartArea}>
            {/* Reference gridlines */}
            <View style={[styles.gridLine, { top: 10, borderColor: theme.borderStrong }]} />
            <View style={[styles.gridLine, { top: 48, borderColor: theme.borderStrong }]} />
            <View
              style={[
                styles.baseLine,
                { backgroundColor: theme.borderStrong },
              ]}
            />

            <View style={styles.barsRow}>
              {weeklySpending.map((week, idx) => (
                <View key={week.label} style={styles.barCol}>
                  <View style={styles.barTrack}>
                    <Animated.View
                      style={[
                        styles.bar,
                        {
                          height: barAnims[idx],
                          backgroundColor: week.highlight ? theme.accent : theme.secondary,
                          opacity: idx === 1 ? 1 : idx === 2 ? 0.8 : idx === 0 ? 0.85 : 0.72,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    style={[
                      styles.barLabel,
                      { color: idx === 1 ? theme.accent : theme.muted },
                    ]}
                  >
                    {week.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickRow}>
          {QUICK_LINKS.map((item) => (
            <Pressable
              key={item.href}
              onPress={() => router.push(item.href)}
              style={({ pressed }) => [
                styles.quickPill,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.borderStrong,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Feather name={item.icon} size={15} color={theme.accent} />
              <Text style={[styles.quickLabel, { color: theme.textSecondary }]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Recent Transactions */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.cardLabel, { color: theme.subtext }]}>RECENT TRANSACTIONS</Text>
          <TouchableOpacity onPress={() => router.push("/transaction")}>
            <Text style={[styles.seeAllText, { color: theme.accent }]}>See All →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.txList}>
          {recentTransactions.map((tx, idx) => {
            const isIncome = tx.type === "income";
            const amountColor = isIncome
              ? theme.accent
              : idx === 0
              ? theme.dangerText
              : theme.textSecondary;

            return (
              <View
                key={tx.id}
                style={[
                  styles.txRow,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <View style={[styles.txBadge, { backgroundColor: theme.border }]}>
                  <Text style={[styles.txBadgeText, { color: tx.accent }]}>{tx.code}</Text>
                </View>

                <View style={styles.txMeta}>
                  <Text style={[styles.txName, { color: theme.text }]}>{tx.category}</Text>
                  <Text style={[styles.txDate, { color: theme.muted }]}>{tx.date}</Text>
                </View>

                <Text style={[styles.txAmount, { color: amountColor }]}>
                  {isIncome ? "+" : "-"}
                  {formatPeso(tx.amount)}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <NavBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 118,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.6,
    marginBottom: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  avatarBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.2,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  cardLabel: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  percentText: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    fontWeight: "700",
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    gap: 10,
  },
  amountGroup: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: 6,
  },
  heroAmount: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  limitAmount: {
    fontSize: 14,
    fontWeight: "600",
  },
  editPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  editPillText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: "700",
  },
  progressTrack: {
    height: 12,
    borderRadius: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 6,
  },
  trendTag: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.2,
  },
  chartArea: {
    position: "relative",
    height: 128,
    paddingTop: 6,
    justifyContent: "flex-end",
  },
  gridLine: {
    position: "absolute",
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderStyle: "dashed",
  },
  baseLine: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 22,
    height: 1,
  },
  barsRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
    height: 120,
    paddingHorizontal: 6,
  },
  barCol: {
    alignItems: "center",
    gap: 8,
  },
  barTrack: {
    height: 98,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  bar: {
    width: 38,
    borderRadius: 9,
  },
  barLabel: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: "600",
  },
  quickRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 20,
  },
  quickPill: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  quickLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: "600",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  seeAllText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: "700",
  },
  txList: {
    gap: 9,
  },
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  txBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  txBadgeText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: "700",
  },
  txMeta: {
    flex: 1,
  },
  txName: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 2,
  },
  txDate: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
  },
  txAmount: {
    fontFamily: Fonts.mono,
    fontSize: 13.5,
    fontWeight: "700",
  },
});
