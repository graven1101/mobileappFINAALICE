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
import { useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

const QUICK_CATEGORIES = ["Food", "Travel", "Shopping", "Groceries", "Bill Payment", "Salary"];

export default function AddTransactionScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { addTransaction } = useFinance();

  const [type, setType] = useState<"expense" | "income">("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [payment, setPayment] = useState("Primary Card");
  const [note, setNote] = useState("");
  const [errorText, setErrorText] = useState("");

  const handleSave = () => {
    const parsed = Number(amount.replace(/[^0-9.]/g, ""));
    if (!parsed || parsed <= 0) {
      setErrorText("Enter a valid amount greater than 0.");
      return;
    }
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, "0")}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getFullYear()).slice(-2)}`;

    addTransaction({
      category: category.trim() || "Other",
      type,
      amount: Math.round(parsed),
      date: dateStr,
      payment: payment.trim() || "Cash",
      note: note.trim(),
    });
    router.replace("/home");
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Feather name="arrow-left" size={20} color={theme.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: theme.text }]}>Add Transaction</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Type toggle */}
          <View
            style={[
              styles.typeToggle,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            {(["expense", "income"] as const).map((t) => {
              const active = type === t;
              return (
                <TouchableOpacity
                  key={t}
                  onPress={() => setType(t)}
                  style={[
                    styles.typeBtn,
                    active && {
                      backgroundColor: t === "income" ? theme.accent : theme.danger,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.typeBtnText,
                      {
                        color: active
                          ? t === "income"
                            ? theme.accentInk
                            : "#ffffff"
                          : theme.subtext,
                      },
                    ]}
                  >
                    {t.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.label, { color: theme.subtext }]}>AMOUNT (₱)</Text>
            <TextInput
              style={[
                styles.amountInput,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.accentBorder,
                  color: theme.text,
                },
              ]}
              placeholder="0.00"
              placeholderTextColor={theme.muted}
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>CATEGORY</Text>
            <View style={styles.chipsWrap}>
              {QUICK_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategory(cat)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active ? theme.accentSoft : theme.canvasDeep,
                        borderColor: active ? theme.accent : theme.borderStrong,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        { color: active ? theme.accent : theme.subtext },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.label, { color: theme.subtext }]}>PAYMENT METHOD</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="Primary Card / Cash / E-Wallet"
              placeholderTextColor={theme.muted}
              value={payment}
              onChangeText={setPayment}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>NOTE (OPTIONAL)</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="Short description"
              placeholderTextColor={theme.muted}
              value={note}
              onChangeText={setNote}
            />

            {!!errorText && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorText}</Text>
            )}

            <TouchableOpacity
              onPress={handleSave}
              activeOpacity={0.86}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                SAVE TRANSACTION
              </Text>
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
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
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
  typeToggle: {
    flexDirection: "row",
    padding: 4,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 16,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 999,
    alignItems: "center",
  },
  typeBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.3,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 20,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.3,
    marginBottom: 7,
  },
  amountInput: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 18,
  },
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 18,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  chipText: {
    fontFamily: Fonts.mono,
    fontSize: 11.5,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 12,
    marginBottom: 12,
  },
  primaryBtn: {
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 6,
  },
  primaryBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12.5,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
});
