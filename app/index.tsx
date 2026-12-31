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
import { useTheme } from "../context/ThemeContext";
import { Fonts } from "../constants/theme";

export default function SignInScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
          {/* Brand */}
          <View style={styles.brandBlock}>
            <View
              style={[
                styles.logoBadge,
                { backgroundColor: theme.surfaceElevated, borderColor: theme.accentBorder },
              ]}
            >
              <Text style={[styles.logoText, { color: theme.text }]}>
                R<Text style={{ color: theme.accent }}>G</Text>
              </Text>
            </View>
            <Text style={[styles.eyebrow, { color: theme.accent }]}>PERSONAL FINANCE</Text>
            <Text style={[styles.brandTitle, { color: theme.text }]}>
              Budget <Text style={{ color: theme.accent }}>Tracker.</Text>
            </Text>
            <Text style={[styles.brandSub, { color: theme.subtext }]}>
              Track spending analytics, category limits, savings goals &amp; cards.
            </Text>
          </View>

          {/* Form Card */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.borderStrong },
            ]}
          >
            <Text style={[styles.formTitle, { color: theme.text }]}>Welcome back</Text>
            <Text style={[styles.formSub, { color: theme.subtext }]}>
              Sign in to continue to your dashboard.
            </Text>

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
              placeholder="graven1101@gmail.com"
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
              placeholder="Enter password"
              placeholderTextColor={theme.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => router.replace("/home")}
              activeOpacity={0.86}
              accessibilityRole="button"
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>SIGN IN</Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: theme.subtext }]}>
              Don&apos;t have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/signUP")}>
              <Text style={[styles.footerLink, { color: theme.accent }]}>Create Account</Text>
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
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 22,
    paddingVertical: 32,
  },
  brandBlock: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  logoText: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -1,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 2,
    marginBottom: 8,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 8,
  },
  brandSub: {
    fontSize: 13.5,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 300,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 22,
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 4,
  },
  formSub: {
    fontSize: 13,
    marginBottom: 20,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.3,
    marginBottom: 7,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    marginBottom: 16,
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
