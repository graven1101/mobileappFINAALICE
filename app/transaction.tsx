import React, { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { formatPeso, TransactionItem, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

const CATEGORIES = ["View All", "Food", "Shopping", "Travel", "Groceries", "Bill Payment"];

export default function TransactionsScreen() {
  const { theme } = useTheme();
  const { transactions, totalSpent } = useFinance();
  const [selectedCategory, setSelectedCategory] = useState("View All");

  const filtered = useMemo(() => {
    if (selectedCategory === "View All") return transactions;
    return transactions.filter((t) =>
      t.category.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  }, [transactions, selectedCategory]);

  const grouped = useMemo(() => {
    const map: Record<string, TransactionItem[]> = {};
    filtered.forEach((tx) => {
      if (!map[tx.week]) map[tx.week] = [];
      map[tx.week].push(tx);
    });
    return Object.entries(map);
  }, [filtered]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: theme.accent }]}>TRANSACTIONS</Text>
          <Text style={[styles.title, { color: theme.text }]}>History</Text>
        </View>

        {/* Summary card */}
        <View
          style={[
            styles.summaryCard,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <Text style={[styles.summaryLabel, { color: theme.subtext }]}>
            TOTAL SPENT THIS MONTH
          </Text>
          <Text style={[styles.summaryAmount, { color: theme.text }]}>
            {formatPeso(totalSpent)}
          </Text>
          <Text style={[styles.summaryCount, { color: theme.accent }]}>
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"} shown
          </Text>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          style={styles.chipsScroll}
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.accent : theme.surface,
                    borderColor: active ? theme.accent : theme.borderStrong,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? theme.accentInk : theme.subtext },
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Weekly Grouped List */}
        {grouped.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.emptyText, { color: theme.subtext }]}>
              No transactions in &ldquo;{selectedCategory}&rdquo; yet.
            </Text>
          </View>
        ) : (
          grouped.map(([week, items]) => (
            <View key={week} style={styles.groupBlock}>
              <Text style={[styles.groupTitle, { color: theme.muted }]}>
                {week.toUpperCase()}
              </Text>
              <View style={styles.txList}>
                {items.map((tx) => {
                  const isIncome = tx.type === "income";
                  return (
                    <View
                      key={tx.id}
                      style={[
                        styles.txRow,
                        { backgroundColor: theme.surface, borderColor: theme.border },
                      ]}
                    >
                      <View style={[styles.txBadge, { backgroundColor: theme.border }]}>
                        <Text style={[styles.txBadgeText, { color: tx.accent }]}>
                          {tx.code}
                        </Text>
                      </View>
                      <View style={styles.txMeta}>
                        <Text style={[styles.txName, { color: theme.text }]}>
                          {tx.category}
                        </Text>
                        <Text style={[styles.txDate, { color: theme.muted }]}>
                          {tx.date}
                          {tx.payment ? ` · ${tx.payment}` : ""}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.txAmount,
                          { color: isIncome ? theme.accent : theme.textSecondary },
                        ]}
                      >
                        {isIncome ? "+" : "-"}
                        {formatPeso(tx.amount)}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          ))
        )}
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
  header: {
    marginBottom: 18,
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
  summaryCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
  },
  summaryLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.3,
    marginBottom: 6,
  },
  summaryAmount: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 4,
  },
  summaryCount: {
    fontFamily: Fonts.mono,
    fontSize: 11.5,
  },
  chipsScroll: {
    marginBottom: 20,
  },
  chipsRow: {
    gap: 8,
    paddingRight: 20,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: {
    fontFamily: Fonts.mono,
    fontSize: 11.5,
    fontWeight: "600",
  },
  groupBlock: {
    marginBottom: 20,
  },
  groupTitle: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.5,
    marginBottom: 10,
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
  emptyCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
  },
});
