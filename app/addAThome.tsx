import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { formatPeso, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

const PRESETS = [25000, 33000, 50000];

export default function EditBudgetScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { monthlyLimit, setMonthlyLimit } = useFinance();

  const [amount, setAmount] = useState(String(monthlyLimit));
  const [errorText, setErrorText] = useState("");

  const handleSaveBudget = () => {
    const parsed = Number(amount.replace(/[^0-9.]/g, ""));
    if (!parsed || parsed <= 0) {
      setErrorText("Enter a valid monthly budget greater than 0.");
      return;
    }
    setMonthlyLimit(parsed);
    router.back();
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Feather name="arrow-left" size={20} color={theme.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: theme.text }]}>Edit Monthly Budget</Text>
            <View style={{ width: 40 }} />
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.label, { color: theme.accent }]}>MONTHLY LIMIT (₱)</Text>
            <TextInput
              style={[
                styles.amountInput,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.accentBorder,
                  color: theme.text,
                },
              ]}
              placeholder="33000"
              placeholderTextColor={theme.muted}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
            />

            <Text style={[styles.label, { color: theme.subtext }]}>QUICK PRESETS</Text>
            <View style={styles.presetRow}>
              {PRESETS.map((preset) => {
                const active = Number(amount.replace(/[^0-9.]/g, "")) === preset;
                return (
                  <TouchableOpacity
                    key={preset}
                    onPress={() => setAmount(String(preset))}
                    style={[
                      styles.presetPill,
                      {
                        backgroundColor: active ? theme.accentSoft : theme.canvasDeep,
                        borderColor: active ? theme.accent : theme.borderStrong,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.presetText,
                        { color: active ? theme.accent : theme.subtext },
                      ]}
                    >
                      {formatPeso(preset)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {!!errorText && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorText}</Text>
            )}

            <TouchableOpacity
              onPress={handleSaveBudget}
              activeOpacity={0.86}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                SAVE BUDGET
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              style={[styles.secondaryBtn, { borderColor: theme.borderStrong }]}
            >
              <Text style={[styles.secondaryBtnText, { color: theme.subtext }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: "800",
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 22,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  amountInput: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 20,
  },
  presetRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 22,
  },
  presetPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  presetText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: "700",
  },
  errorText: {
    fontSize: 12,
    marginBottom: 12,
  },
  primaryBtn: {
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 10,
  },
  primaryBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12.5,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  secondaryBtn: {
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 13,
    alignItems: "center",
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
