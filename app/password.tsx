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
import { Fonts } from "../constants/theme";

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [newPassword, setNewPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const checks = [
    { label: "At least 8 characters", ok: newPassword.length >= 8 },
    { label: "Contains a number", ok: /\d/.test(newPassword) },
    { label: "Contains an uppercase letter", ok: /[A-Z]/.test(newPassword) },
    { label: "Contains a lowercase letter", ok: /[a-z]/.test(newPassword) },
    { label: "Passwords match", ok: newPassword.length > 0 && newPassword === verifyPassword },
  ];

  const allValid = checks.every((c) => c.ok);

  const handleSave = () => {
    if (!allValid) {
      setErrorMsg("Please meet all password requirements below.");
      setSuccessMsg("");
      return;
    }
    setErrorMsg("");
    setSuccessMsg("Password updated successfully.");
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
            <Text style={[styles.headerTitle, { color: theme.text }]}>Change Password</Text>
            <View style={{ width: 40 }} />
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.label, { color: theme.subtext }]}>NEW PASSWORD</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: theme.canvasDeep, borderColor: theme.borderStrong, color: theme.text },
              ]}
              placeholder="Enter new password"
              placeholderTextColor={theme.muted}
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>CONFIRM PASSWORD</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: theme.canvasDeep, borderColor: theme.borderStrong, color: theme.text },
              ]}
              placeholder="Repeat new password"
              placeholderTextColor={theme.muted}
              secureTextEntry
              value={verifyPassword}
              onChangeText={setVerifyPassword}
            />

            <View style={styles.checksList}>
              {checks.map((c) => (
                <View key={c.label} style={styles.checkRow}>
                  <Feather
                    name={c.ok ? "check-circle" : "circle"}
                    size={15}
                    color={c.ok ? theme.accent : theme.muted}
                  />
                  <Text
                    style={[
                      styles.checkText,
                      { color: c.ok ? theme.textSecondary : theme.muted },
                    ]}
                  >
                    {c.label}
                  </Text>
                </View>
              ))}
            </View>

            {!!errorMsg && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorMsg}</Text>
            )}
            {!!successMsg && (
              <Text style={[styles.successText, { color: theme.accent }]}>{successMsg}</Text>
            )}

            <TouchableOpacity
              onPress={handleSave}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                UPDATE PASSWORD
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
  card: { borderRadius: 22, borderWidth: 1, padding: 20 },
  label: { fontFamily: Fonts.mono, fontSize: 10.5, letterSpacing: 1.3, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
  },
  checksList: { gap: 9, marginVertical: 10 },
  checkRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  checkText: { fontSize: 13 },
  errorText: { fontSize: 12.5, marginTop: 8 },
  successText: { fontFamily: Fonts.mono, fontSize: 12, marginTop: 8 },
  primaryBtn: {
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 16,
  },
  primaryBtnText: { fontFamily: Fonts.mono, fontSize: 12.5, fontWeight: "700", letterSpacing: 1.4 },
});
