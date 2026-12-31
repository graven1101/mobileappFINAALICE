import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { formatPeso, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

export default function BudgetingScreen() {
  const { theme } = useTheme();
  const { budgets, addBudget, deleteBudget, alerts, toggleAlert } = useFinance();

  const [showAddModal, setShowAddModal] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [limitInput, setLimitInput] = useState("");
  const [errorText, setErrorText] = useState("");

  const progressMap = useRef<Record<string, Animated.Value>>({}).current;

  useEffect(() => {
    const animations = budgets.map((b) => {
      if (!progressMap[b.id]) {
        progressMap[b.id] = new Animated.Value(0);
      }
      const pct = Math.min(100, (b.spent / Math.max(1, b.limit)) * 100);
      return Animated.timing(progressMap[b.id], {
        toValue: pct,
        duration: 850,
        useNativeDriver: false,
      });
    });
    Animated.stagger(70, animations).start();
  }, [budgets, progressMap]);

  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const totalLimit = budgets.reduce((s, b) => s + b.limit, 0);

  const handleSave = () => {
    const parsedLimit = Number(limitInput.replace(/[^0-9.]/g, ""));
    if (!categoryName.trim() || !parsedLimit || parsedLimit <= 0) {
      setErrorText("Enter a category name and valid peso limit.");
      return;
    }
    addBudget(categoryName.trim(), Math.round(parsedLimit));
    setCategoryName("");
    setLimitInput("");
    setErrorText("");
    setShowAddModal(false);
  };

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
            <Text style={[styles.eyebrow, { color: theme.accent }]}>BUDGETING</Text>
            <Text style={[styles.title, { color: theme.text }]}>Category Limits</Text>
          </View>

          <TouchableOpacity
            onPress={() => setShowAddModal(true)}
            activeOpacity={0.85}
            style={[styles.addBtn, { backgroundColor: theme.accent }]}
          >
            <Feather name="plus" size={15} color={theme.accentInk} />
            <Text style={[styles.addBtnText, { color: theme.accentInk }]}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Summary pill row */}
        <View
          style={[
            styles.summaryRow,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <View style={styles.summaryCol}>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>TOTAL SPENT</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              {formatPeso(totalSpent)}
            </Text>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: theme.borderStrong }]} />
          <View style={styles.summaryCol}>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>ALLOCATED</Text>
            <Text style={[styles.summaryValue, { color: theme.accent }]}>
              {formatPeso(totalLimit)}
            </Text>
          </View>
        </View>

        {/* Category Limit Cards */}
        <View style={styles.list}>
          {budgets.map((budget) => {
            if (!progressMap[budget.id]) {
              progressMap[budget.id] = new Animated.Value(
                Math.min(100, (budget.spent / Math.max(1, budget.limit)) * 100)
              );
            }
            const pct = Math.min(100, Math.round((budget.spent / Math.max(1, budget.limit)) * 100));
            const widthInterpolated = progressMap[budget.id].interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            });

            return (
              <View
                key={budget.id}
                style={[
                  styles.budgetCard,
                  { backgroundColor: theme.surface, borderColor: theme.borderStrong },
                ]}
              >
                <View style={styles.budgetTopRow}>
                  <Text style={[styles.budgetName, { color: theme.text }]}>
                    {budget.category}
                  </Text>
                  <View style={styles.budgetRightMeta}>
                    <Text style={[styles.budgetAmounts, { color: budget.color }]}>
                      {formatPeso(budget.spent)} / {formatPeso(budget.limit)}
                    </Text>
                    {budgets.length > 1 && (
                      <TouchableOpacity
                        onPress={() => deleteBudget(budget.id)}
                        hitSlop={8}
                        accessibilityLabel={`Remove ${budget.category}`}
                      >
                        <Feather name="x" size={14} color={theme.muted} />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                <View style={[styles.track, { backgroundColor: theme.border }]}>
                  <Animated.View
                    style={[
                      styles.fill,
                      { width: widthInterpolated, backgroundColor: budget.color },
                    ]}
                  />
                </View>

                <View style={styles.budgetFooter}>
                  <Text style={[styles.budgetFootText, { color: theme.muted }]}>
                    {formatPeso(Math.max(0, budget.limit - budget.spent))} left
                  </Text>
                  <Text style={[styles.budgetFootText, { color: budget.color }]}>{pct}%</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Smart Alerts Card */}
        <View
          style={[
            styles.alertsCard,
            { backgroundColor: theme.surface, borderColor: theme.accentBorder },
          ]}
        >
          <Text style={[styles.alertsEyebrow, { color: theme.accent }]}>SMART ALERTS</Text>

          <View style={[styles.alertRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.alertLabel, { color: theme.textSecondary }]}>
              Low balance warning
            </Text>
            <Switch
              value={alerts.lowBalance}
              onValueChange={() => toggleAlert("lowBalance")}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={alerts.lowBalance ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View style={[styles.alertRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.alertLabel, { color: theme.textSecondary }]}>
              Budget exceeded alert
            </Text>
            <Switch
              value={alerts.budgetExceeded}
              onValueChange={() => toggleAlert("budgetExceeded")}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={alerts.budgetExceeded ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View style={[styles.alertRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Text style={[styles.alertLabel, { color: theme.textSecondary }]}>
              Weekly summary report
            </Text>
            <Switch
              value={alerts.weeklyReport}
              onValueChange={() => toggleAlert("weeklyReport")}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={alerts.weeklyReport ? theme.accentInk : theme.switchThumbOff}
            />
          </View>
        </View>
      </ScrollView>

      {/* Add Budget Modal */}
      <Modal
        visible={showAddModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAddModal(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowAddModal(false)}>
          <Pressable
            style={[
              styles.modalCard,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.borderStrong },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>New Category Limit</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Feather name="x" size={20} color={theme.subtext} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>CATEGORY NAME</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="e.g. Groceries, Utilities"
              placeholderTextColor={theme.muted}
              value={categoryName}
              onChangeText={setCategoryName}
            />

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>MONTHLY LIMIT (₱)</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="5000"
              placeholderTextColor={theme.muted}
              keyboardType="numeric"
              value={limitInput}
              onChangeText={setLimitInput}
            />

            {!!errorText && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorText}</Text>
            )}

            <TouchableOpacity
              onPress={handleSave}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                SAVE CATEGORY
              </Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.6,
    marginBottom: 3,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  addBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: "700",
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 16,
  },
  summaryCol: {
    flex: 1,
  },
  summaryDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 16,
  },
  summaryLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  list: {
    gap: 11,
    marginBottom: 16,
  },
  budgetCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
  budgetTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  budgetName: {
    fontSize: 15,
    fontWeight: "700",
    flexShrink: 1,
  },
  budgetRightMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  budgetAmounts: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: "700",
  },
  track: {
    height: 9,
    borderRadius: 5,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 5,
  },
  budgetFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  budgetFootText: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
  },
  alertsCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
  },
  alertsEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  alertRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  alertLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(6, 10, 15, 0.78)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    borderRadius: 22,
    borderWidth: 1,
    padding: 22,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: "800",
  },
  inputLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
  },
  errorText: {
    fontSize: 12,
    marginBottom: 12,
  },
  primaryBtn: {
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  primaryBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
});
