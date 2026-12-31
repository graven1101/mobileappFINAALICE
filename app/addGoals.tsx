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
import { formatPeso, SavingsGoal, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

const PRIORITIES: SavingsGoal["priority"][] = ["High", "Medium", "Low"];

export default function AddGoalsScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { addGoal } = useFinance();

  const [name, setName] = useState("Dream Home Down Payment");
  const [targetInput, setTargetInput] = useState("250000");
  const [savedInput, setSavedInput] = useState("50000");
  const [deadline, setDeadline] = useState("Dec 2028");
  const [priority, setPriority] = useState<SavingsGoal["priority"]>("High");
  const [errorText, setErrorText] = useState("");

  const targetNum = Math.max(0, Number(targetInput.replace(/[^0-9.]/g, "")) || 0);
  const savedNum = Math.max(0, Number(savedInput.replace(/[^0-9.]/g, "")) || 0);
  const remaining = Math.max(0, targetNum - savedNum);
  const pct = targetNum > 0 ? Math.min(100, Math.round((savedNum / targetNum) * 100)) : 0;

  const handleCreateGoal = () => {
    if (!name.trim() || targetNum <= 0) {
      setErrorText("Enter a goal name and a valid target amount.");
      return;
    }
    addGoal({
      name: name.trim(),
      target: Math.round(targetNum),
      saved: Math.round(savedNum),
      deadline: deadline.trim() || "Dec 2027",
      priority,
    });
    router.replace("/goals");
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
            <Text style={[styles.headerTitle, { color: theme.text }]}>Set Goal</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Live Preview Card */}
          <View
            style={[
              styles.previewCard,
              { backgroundColor: theme.surface, borderColor: theme.accentBorder },
            ]}
          >
            <View style={styles.previewTop}>
              <Text style={[styles.previewTag, { color: theme.accent }]}>
                {priority.toUpperCase()} PRIORITY
              </Text>
              <Text style={[styles.previewPct, { color: theme.accent }]}>{pct}%</Text>
            </View>
            <Text style={[styles.previewName, { color: theme.text }]}>
              {name.trim() || "Your Goal Name"}
            </Text>
            <Text style={[styles.previewSub, { color: theme.subtext }]}>
              Saved {formatPeso(savedNum)} / {formatPeso(targetNum)} · {formatPeso(remaining)} left
            </Text>
            <View style={[styles.track, { backgroundColor: theme.border }]}>
              <View
                style={[styles.fill, { width: `${pct}%`, backgroundColor: theme.accent }]}
              />
            </View>
          </View>

          {/* Form Card */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.label, { color: theme.subtext }]}>GOAL NAME</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="e.g. New Laptop"
              placeholderTextColor={theme.muted}
              value={name}
              onChangeText={setName}
            />

            <View style={styles.twoCol}>
              <View style={styles.halfCol}>
                <Text style={[styles.label, { color: theme.subtext }]}>TARGET (₱)</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                      color: theme.text,
                    },
                  ]}
                  keyboardType="numeric"
                  value={targetInput}
                  onChangeText={setTargetInput}
                />
              </View>
              <View style={styles.halfCol}>
                <Text style={[styles.label, { color: theme.subtext }]}>SAVED (₱)</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                      color: theme.text,
                    },
                  ]}
                  keyboardType="numeric"
                  value={savedInput}
                  onChangeText={setSavedInput}
                />
              </View>
            </View>

            <Text style={[styles.label, { color: theme.subtext }]}>TARGET DATE</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="Dec 2028"
              placeholderTextColor={theme.muted}
              value={deadline}
              onChangeText={setDeadline}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>PRIORITY</Text>
            <View style={styles.priorityRow}>
              {PRIORITIES.map((p) => {
                const active = priority === p;
                return (
                  <TouchableOpacity
                    key={p}
                    onPress={() => setPriority(p)}
                    style={[
                      styles.priorityPill,
                      {
                        backgroundColor: active ? theme.accentSoft : theme.canvasDeep,
                        borderColor: active ? theme.accent : theme.borderStrong,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.priorityText,
                        { color: active ? theme.accent : theme.subtext },
                      ]}
                    >
                      {p}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {!!errorText && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorText}</Text>
            )}

            <TouchableOpacity
              onPress={handleCreateGoal}
              activeOpacity={0.86}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                CREATE GOAL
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
    marginBottom: 18,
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
  previewCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginBottom: 16,
  },
  previewTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  previewTag: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    fontWeight: "700",
  },
  previewPct: {
    fontFamily: Fonts.mono,
    fontSize: 14,
    fontWeight: "700",
  },
  previewName: {
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 4,
  },
  previewSub: {
    fontFamily: Fonts.mono,
    fontSize: 11.5,
    marginBottom: 12,
  },
  track: {
    height: 10,
    borderRadius: 5,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 5,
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
  twoCol: {
    flexDirection: "row",
    gap: 10,
  },
  halfCol: {
    flex: 1,
  },
  priorityRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 18,
  },
  priorityPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  priorityText: {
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
  },
  primaryBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12.5,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
});
