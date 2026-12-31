import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { formatPeso, MilestoneItem, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

const MONTHLY_DATA = [
  { month: "Jan", savings: 20000, height: 52 },
  { month: "Feb", savings: 23000, height: 62 },
  { month: "Mar", savings: 22000, height: 58 },
  { month: "Apr", savings: 15000, height: 40 },
  { month: "May", savings: 24000, height: 66 },
  { month: "Jun", savings: 26000, height: 74 },
];

const PRIORITIES: MilestoneItem["priority"][] = ["high", "medium", "low"];

export default function ProgressScreen() {
  const { theme } = useTheme();
  const { milestones, addMilestone } = useFinance();

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("Dec 2027");
  const [priority, setPriority] = useState<MilestoneItem["priority"]>("medium");
  const [errorText, setErrorText] = useState("");

  const progressMap = useRef<Record<string, Animated.Value>>({}).current;

  useEffect(() => {
    const anims = milestones.map((m) => {
      if (!progressMap[m.id]) {
        progressMap[m.id] = new Animated.Value(0);
      }
      return Animated.timing(progressMap[m.id], {
        toValue: Math.min(100, (m.current / Math.max(1, m.target)) * 100),
        duration: 850,
        useNativeDriver: false,
      });
    });
    Animated.stagger(80, anims).start();
  }, [milestones, progressMap]);

  const handleAddMilestone = () => {
    const num = Number(target.replace(/[^0-9.]/g, ""));
    if (!name.trim() || !num || num <= 0) {
      setErrorText("Enter a milestone name and valid target amount.");
      return;
    }
    addMilestone({
      milestone: name.trim(),
      target: Math.round(num),
      deadline: deadline.trim() || "Dec 2027",
      priority,
    });
    setName("");
    setTarget("");
    setErrorText("");
    setShowModal(false);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.accent }]}>ANALYTICS</Text>
            <Text style={[styles.title, { color: theme.text }]}>Financial Progress</Text>
          </View>
          <TouchableOpacity
            onPress={() => setShowModal(true)}
            style={[styles.addBtn, { backgroundColor: theme.accent }]}
          >
            <Feather name="plus" size={15} color={theme.accentInk} />
            <Text style={[styles.addBtnText, { color: theme.accentInk }]}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* KPI Grid */}
        <View style={styles.kpiGrid}>
          <View
            style={[
              styles.kpiCard,
              { backgroundColor: theme.surface, borderColor: theme.accentBorder },
            ]}
          >
            <Text style={[styles.kpiLabel, { color: theme.accent }]}>SAVINGS RATE</Text>
            <Text style={[styles.kpiValue, { color: theme.text }]}>28%</Text>
            <Text style={[styles.kpiSub, { color: theme.muted }]}>Avg {formatPeso(21666)}/mo</Text>
          </View>
          <View
            style={[
              styles.kpiCard,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.kpiLabel, { color: theme.secondary }]}>NET WORTH</Text>
            <Text style={[styles.kpiValue, { color: theme.text }]}>{formatPeso(850000)}</Text>
            <Text style={[styles.kpiSub, { color: theme.accent }]}>+12.5% YoY</Text>
          </View>
        </View>

        {/* 6-Month Bar Summary */}
        <View
          style={[
            styles.chartCard,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <View style={styles.chartHeader}>
            <Text style={[styles.cardLabel, { color: theme.subtext }]}>MONTHLY SAVINGS</Text>
            <Text style={[styles.cardTag, { color: theme.secondary }]}>6 MONTHS</Text>
          </View>
          <View style={styles.barsRow}>
            {MONTHLY_DATA.map((m, idx) => (
              <View key={m.month} style={styles.barCol}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: m.height,
                        backgroundColor: idx >= 4 ? theme.accent : theme.secondary,
                        opacity: idx === 5 ? 1 : 0.78,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barLabel, { color: theme.muted }]}>{m.month}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Milestones */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>MILESTONES</Text>
        <View style={styles.list}>
          {milestones.map((m) => {
            const pct = Math.min(100, Math.round((m.current / Math.max(1, m.target)) * 100));
            if (!progressMap[m.id]) {
              progressMap[m.id] = new Animated.Value(pct);
            }
            const widthInterpolated = progressMap[m.id].interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            });

            return (
              <View
                key={m.id}
                style={[
                  styles.milestoneCard,
                  { backgroundColor: theme.surface, borderColor: theme.borderStrong },
                ]}
              >
                <View style={styles.milestoneTop}>
                  <View style={[styles.codeBadge, { backgroundColor: theme.border }]}>
                    <Text style={[styles.codeText, { color: m.color }]}>{m.code}</Text>
                  </View>
                  <View style={styles.milestoneMeta}>
                    <Text style={[styles.milestoneName, { color: theme.text }]}>
                      {m.milestone}
                    </Text>
                    <Text style={[styles.milestoneSub, { color: theme.muted }]}>
                      Due {m.deadline} · {m.priority.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={[styles.milestonePct, { color: m.color }]}>{pct}%</Text>
                </View>
                <View style={[styles.track, { backgroundColor: theme.border }]}>
                  <Animated.View
                    style={[styles.fill, { width: widthInterpolated, backgroundColor: m.color }]}
                  />
                </View>
                <Text style={[styles.milestoneAmounts, { color: theme.subtext }]}>
                  {formatPeso(m.current)} / {formatPeso(m.target)}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowModal(false)}>
          <Pressable
            style={[
              styles.modalCard,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.borderStrong },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>New Milestone</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Feather name="x" size={20} color={theme.subtext} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>MILESTONE NAME</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: theme.canvasDeep, borderColor: theme.borderStrong, color: theme.text },
              ]}
              placeholder="e.g. Tuition Reserve"
              placeholderTextColor={theme.muted}
              value={name}
              onChangeText={setName}
            />

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>TARGET (₱)</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: theme.canvasDeep, borderColor: theme.borderStrong, color: theme.text },
              ]}
              placeholder="100000"
              placeholderTextColor={theme.muted}
              keyboardType="numeric"
              value={target}
              onChangeText={setTarget}
            />

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>DEADLINE</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: theme.canvasDeep, borderColor: theme.borderStrong, color: theme.text },
              ]}
              placeholder="Dec 2027"
              placeholderTextColor={theme.muted}
              value={deadline}
              onChangeText={setDeadline}
            />

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>PRIORITY</Text>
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
                      {p.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {!!errorText && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorText}</Text>
            )}

            <TouchableOpacity
              onPress={handleAddMilestone}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                SAVE MILESTONE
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
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  eyebrow: { fontFamily: Fonts.mono, fontSize: 11, letterSpacing: 1.6, marginBottom: 3 },
  title: { fontSize: 27, fontWeight: "800", letterSpacing: -0.6 },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  addBtnText: { fontFamily: Fonts.mono, fontSize: 12, fontWeight: "700" },
  kpiGrid: { flexDirection: "row", gap: 11, marginBottom: 14 },
  kpiCard: { flex: 1, borderRadius: 18, borderWidth: 1, padding: 16 },
  kpiLabel: { fontFamily: Fonts.mono, fontSize: 10, letterSpacing: 1.2, marginBottom: 6 },
  kpiValue: { fontSize: 22, fontWeight: "800", letterSpacing: -0.6, marginBottom: 4 },
  kpiSub: { fontFamily: Fonts.mono, fontSize: 10.5 },
  chartCard: { borderRadius: 20, borderWidth: 1, padding: 18, marginBottom: 20 },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  cardLabel: { fontFamily: Fonts.mono, fontSize: 11, letterSpacing: 1.4 },
  cardTag: { fontFamily: Fonts.mono, fontSize: 11, letterSpacing: 1.1 },
  barsRow: { flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end" },
  barCol: { alignItems: "center", gap: 6 },
  barTrack: { height: 78, justifyContent: "flex-end" },
  bar: { width: 24, borderRadius: 6 },
  barLabel: { fontFamily: Fonts.mono, fontSize: 10.5 },
  sectionLabel: { fontFamily: Fonts.mono, fontSize: 11, letterSpacing: 1.4, marginBottom: 10 },
  list: { gap: 12 },
  milestoneCard: { borderRadius: 18, borderWidth: 1, padding: 16 },
  milestoneTop: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  codeBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  codeText: { fontFamily: Fonts.mono, fontSize: 12, fontWeight: "700" },
  milestoneMeta: { flex: 1 },
  milestoneName: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  milestoneSub: { fontFamily: Fonts.mono, fontSize: 10 },
  milestonePct: { fontFamily: Fonts.mono, fontSize: 14, fontWeight: "700" },
  track: { height: 9, borderRadius: 5, overflow: "hidden", marginBottom: 8 },
  fill: { height: "100%", borderRadius: 5 },
  milestoneAmounts: { fontFamily: Fonts.mono, fontSize: 11 },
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
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: { fontSize: 19, fontWeight: "800" },
  inputLabel: { fontFamily: Fonts.mono, fontSize: 10.5, letterSpacing: 1.2, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    marginBottom: 12,
  },
  priorityRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  priorityPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: "center",
  },
  priorityText: { fontFamily: Fonts.mono, fontSize: 10.5, fontWeight: "700" },
  errorText: { fontSize: 12, marginBottom: 10 },
  primaryBtn: { borderRadius: 999, paddingVertical: 14, alignItems: "center" },
  primaryBtnText: { fontFamily: Fonts.mono, fontSize: 12, fontWeight: "700", letterSpacing: 1.4 },
});
