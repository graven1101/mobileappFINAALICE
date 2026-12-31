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

export default function SignUpScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { updateProfile } = useFinance();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);

  const handleCreateAccount = () => {
    if (fullName.trim() || email.trim()) {
      updateProfile({
        ...(fullName.trim() ? { name: fullName.trim() } : {}),
        ...(email.trim() ? { email: email.trim() } : {}),
      });
    }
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
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={20} color={theme.text} />
          </TouchableOpacity>

          <Text style={[styles.eyebrow, { color: theme.accent }]}>CREATE ACCOUNT</Text>
          <Text style={[styles.title, { color: theme.text }]}>Get Started</Text>
          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Set up your profile to organize budgets, goals, and expenses.
          </Text>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.label, { color: theme.subtext }]}>FULL NAME</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="Raven Gutierrez"
              placeholderTextColor={theme.muted}
              value={fullName}
              onChangeText={setFullName}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>EMAIL ADDRESS</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="you@example.com"
              placeholderTextColor={theme.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>PASSWORD</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="At least 8 characters"
              placeholderTextColor={theme.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>CONFIRM PASSWORD</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="Repeat password"
              placeholderTextColor={theme.muted}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity
              onPress={() => setAgreeTerms((v) => !v)}
              style={styles.termsRow}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkbox,
                  {
                    borderColor: agreeTerms ? theme.accent : theme.borderStrong,
                    backgroundColor: agreeTerms ? theme.accent : "transparent",
                  },
                ]}
              >
                {agreeTerms && <Feather name="check" size={13} color={theme.accentInk} />}
              </View>
              <Text style={[styles.termsText, { color: theme.subtext }]}>
                I agree to the terms of use and privacy policy.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleCreateAccount}
              activeOpacity={0.86}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                CREATE ACCOUNT
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: theme.subtext }]}>
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.replace("/")}>
              <Text style={[styles.footerLink, { color: theme.accent }]}>Sign In</Text>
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
    maxWidth: 440,
    alignSelf: "center",
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 32,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.6,
    marginBottom: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
    marginBottom: 22,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    marginBottom: 20,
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
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
    marginTop: 2,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  termsText: {
    fontSize: 12.5,
    flex: 1,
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
    letterSpacing: 1.6,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: 13.5,
  },
  footerLink: {
    fontSize: 13.5,
    fontWeight: "700",
  },
});
