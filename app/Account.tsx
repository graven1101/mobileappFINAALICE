import React, { useState } from "react";
import {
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
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

export default function AccountScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { profile, updateProfile } = useFinance();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [location, setLocation] = useState(profile.location);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleEdit = () => {
    setName(profile.name);
    setEmail(profile.email);
    setPhone(profile.phone);
    setLocation(profile.location);
    setStatusMsg("");
    setErrorMsg("");
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setErrorMsg("Enter a valid name and email address.");
      return;
    }
    updateProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      location: location.trim(),
    });
    setIsEditing(false);
    setErrorMsg("");
    setStatusMsg("Profile updated.");
  };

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
          <Text style={[styles.headerTitle, { color: theme.text }]}>Account Profile</Text>
          <TouchableOpacity onPress={isEditing ? handleSave : handleEdit}>
            <Text style={[styles.actionLink, { color: theme.accent }]}>
              {isEditing ? "Save" : "Edit"}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.avatarCard,
            { backgroundColor: theme.surface, borderColor: theme.accentBorder },
          ]}
        >
          <View
            style={[
              styles.avatarCircle,
              { backgroundColor: theme.canvasDeep, borderColor: theme.accentBorder },
            ]}
          >
            <Text style={[styles.avatarInitials, { color: theme.accent }]}>
              {profile.initials}
            </Text>
          </View>
          <Text style={[styles.displayName, { color: theme.text }]}>{profile.name}</Text>
          <Text style={[styles.displayMeta, { color: theme.subtext }]}>{profile.location}</Text>
        </View>

        {!!statusMsg && (
          <View
            style={[
              styles.banner,
              { backgroundColor: theme.accentSoft, borderColor: theme.accentBorder },
            ]}
          >
            <Feather name="check-circle" size={15} color={theme.accent} />
            <Text style={[styles.bannerText, { color: theme.accent }]}>{statusMsg}</Text>
          </View>
        )}

        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          {[
            { label: "FULL NAME", value: isEditing ? name : profile.name, onChange: setName },
            { label: "EMAIL", value: isEditing ? email : profile.email, onChange: setEmail },
            { label: "PHONE", value: isEditing ? phone : profile.phone, onChange: setPhone },
            { label: "LOCATION", value: isEditing ? location : profile.location, onChange: setLocation },
          ].map((field, idx, arr) => (
            <View
              key={field.label}
              style={[
                styles.fieldBlock,
                idx === arr.length - 1 && { borderBottomWidth: 0, paddingBottom: 0, marginBottom: 0 },
                { borderBottomColor: theme.border },
              ]}
            >
              <Text style={[styles.fieldLabel, { color: theme.muted }]}>{field.label}</Text>
              {isEditing ? (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                      color: theme.text,
                    },
                  ]}
                  value={field.value}
                  onChangeText={field.onChange}
                />
              ) : (
                <Text style={[styles.fieldValue, { color: theme.text }]}>{field.value}</Text>
              )}
            </View>
          ))}

          {!!errorMsg && (
            <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorMsg}</Text>
          )}

          {isEditing && (
            <View style={styles.editButtons}>
              <TouchableOpacity
                onPress={handleSave}
                style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
              >
                <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                  SAVE CHANGES
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setIsEditing(false)}
                style={[styles.secondaryBtn, { borderColor: theme.borderStrong }]}
              >
                <Text style={[styles.secondaryBtnText, { color: theme.subtext }]}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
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
  actionLink: { fontFamily: Fonts.mono, fontSize: 13, fontWeight: "700" },
  avatarCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarInitials: { fontSize: 26, fontWeight: "800" },
  displayName: { fontSize: 20, fontWeight: "800", marginBottom: 4 },
  displayMeta: { fontFamily: Fonts.mono, fontSize: 11.5 },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
  },
  bannerText: { fontFamily: Fonts.mono, fontSize: 12, fontWeight: "600" },
  card: { borderRadius: 22, borderWidth: 1, padding: 20 },
  fieldBlock: {
    paddingBottom: 14,
    marginBottom: 14,
    borderBottomWidth: 1,
  },
  fieldLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.3,
    marginBottom: 5,
  },
  fieldValue: { fontSize: 15.5, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  errorText: { fontSize: 12, marginTop: 10 },
  editButtons: { marginTop: 18, gap: 10 },
  primaryBtn: { borderRadius: 999, paddingVertical: 14, alignItems: "center" },
  primaryBtnText: { fontFamily: Fonts.mono, fontSize: 12, fontWeight: "700", letterSpacing: 1.4 },
  secondaryBtn: {
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryBtnText: { fontSize: 14, fontWeight: "600" },
});
