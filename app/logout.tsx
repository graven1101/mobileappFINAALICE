import React, { useState } from "react";
import {
  Modal,
  Pressable,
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
import { formatPeso, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

export default function LogoutScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { transactions, totalSpent, cards, profile } = useFinance();

  const [showConfirm, setShowConfirm] = useState(false);
  const [clearCache, setClearCache] = useState(true);
  const [keepBackup, setKeepBackup] = useState(true);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={20} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Sign Out</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Session Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <Text style={[styles.eyebrow, { color: theme.accent }]}>ACTIVE SESSION</Text>
          <Text style={[styles.name, { color: theme.text }]}>{profile.name}</Text>
          <Text style={[styles.meta, { color: theme.subtext }]}>
            {profile.location} · Mobile App
          </Text>

          <View style={styles.statsGrid}>
            <View style={[styles.statBox, { backgroundColor: theme.canvasDeep, borderColor: theme.border }]}>
              <Text style={[styles.statValue, { color: theme.accent }]}>{transactions.length}</Text>
              <Text style={[styles.statLabel, { color: theme.muted }]}>TRANSACTIONS</Text>
            </View>
            <View style={[styles.statBox, { backgroundColor: theme.canvasDeep, borderColor: theme.border }]}>
              <Text style={[styles.statValue, { color: theme.text }]}>{formatPeso(totalSpent)}</Text>
              <Text style={[styles.statLabel, { color: theme.muted }]}>SPENT</Text>
            </View>
            <View style={[styles.statBox, { backgroundColor: theme.canvasDeep, borderColor: theme.border }]}>
              <Text style={[styles.statValue, { color: theme.secondary }]}>{cards.length}</Text>
              <Text style={[styles.statLabel, { color: theme.muted }]}>CARDS</Text>
            </View>
          </View>
        </View>

        {/* Sign Out Options */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <Text style={[styles.eyebrow, { color: theme.subtext }]}>BEFORE YOU GO</Text>
          <View style={[styles.switchRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.switchLabel, { color: theme.textSecondary }]}>Clear local cache</Text>
            <Switch
              value={clearCache}
              onValueChange={setClearCache}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={clearCache ? theme.accentInk : theme.switchThumbOff}
            />
          </View>
          <View style={[styles.switchRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Text style={[styles.switchLabel, { color: theme.textSecondary }]}>Keep data backup</Text>
            <Switch
              value={keepBackup}
              onValueChange={setKeepBackup}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={keepBackup ? theme.accentInk : theme.switchThumbOff}
            />
          </View>
        </View>

        <TouchableOpacity
          onPress={() => setShowConfirm(true)}
          activeOpacity={0.86}
          style={[styles.dangerBtn, { backgroundColor: theme.danger }]}
        >
          <Feather name="log-out" size={16} color="#ffffff" />
          <Text style={styles.dangerBtnText}>SIGN OUT NOW</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={showConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowConfirm(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowConfirm(false)}>
          <Pressable
            style={[
              styles.modalCard,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.borderStrong },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <Text style={[styles.modalTitle, { color: theme.text }]}>Confirm Sign Out</Text>
            <Text style={[styles.modalBody, { color: theme.subtext }]}>
              You will be returned to the sign-in screen. You can sign back in anytime.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setShowConfirm(false)}
                style={[styles.cancelBtn, { borderColor: theme.borderStrong }]}
              >
                <Text style={[styles.cancelText, { color: theme.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setShowConfirm(false);
                  router.replace("/");
                }}
                style={[styles.confirmBtn, { backgroundColor: theme.danger }]}
              >
                <Text style={styles.confirmText}>Sign Out</Text>
              </TouchableOpacity>
            </View>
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
    paddingTop: 12,
    paddingBottom: 118,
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
  headerTitle: { fontSize: 19, fontWeight: "800" },
  card: { borderRadius: 22, borderWidth: 1, padding: 20, marginBottom: 16 },
  eyebrow: { fontFamily: Fonts.mono, fontSize: 10.5, letterSpacing: 1.4, marginBottom: 8 },
  name: { fontSize: 22, fontWeight: "800", marginBottom: 4 },
  meta: { fontFamily: Fonts.mono, fontSize: 11.5, marginBottom: 16 },
  statsGrid: { flexDirection: "row", gap: 8 },
  statBox: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  statValue: { fontSize: 14, fontWeight: "800", marginBottom: 3 },
  statLabel: { fontFamily: Fonts.mono, fontSize: 9, letterSpacing: 0.8 },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  switchLabel: { fontSize: 14, fontWeight: "600" },
  dangerBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 999,
    paddingVertical: 15,
    marginTop: 6,
  },
  dangerBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12.5,
    fontWeight: "700",
    letterSpacing: 1.5,
    color: "#ffffff",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(6, 10, 15, 0.78)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 380,
    alignSelf: "center",
    borderRadius: 22,
    borderWidth: 1,
    padding: 22,
  },
  modalTitle: { fontSize: 19, fontWeight: "800", marginBottom: 8 },
  modalBody: { fontSize: 13.5, lineHeight: 20, marginBottom: 20 },
  modalActions: { flexDirection: "row", gap: 10 },
  cancelBtn: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  cancelText: { fontSize: 14, fontWeight: "600" },
  confirmBtn: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
  },
  confirmText: { fontSize: 14, fontWeight: "700", color: "#ffffff" },
});
