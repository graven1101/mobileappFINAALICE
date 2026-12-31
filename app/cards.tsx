import React, { useState } from "react";
import {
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
import { BankCard, formatPeso, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

const CARD_TYPES: BankCard["cardType"][] = ["Visa", "Mastercard", "American Express"];

export default function CardsScreen() {
  const { theme } = useTheme();
  const { cards, addCard, toggleCardStatus, cardControls, toggleCardControl } = useFinance();

  const [showAddModal, setShowAddModal] = useState(false);
  const [cardName, setCardName] = useState("");
  const [cardType, setCardType] = useState<BankCard["cardType"]>("Visa");
  const [lastFour, setLastFour] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [limitInput, setLimitInput] = useState("");
  const [errorText, setErrorText] = useState("");

  const handleAddCard = () => {
    const parsedLimit = Number(limitInput.replace(/[^0-9.]/g, ""));
    if (!cardName.trim() || lastFour.trim().length !== 4 || !expiryDate.trim() || !parsedLimit) {
      setErrorText("Fill in card name, 4-digit ending, expiry (MM/YY), and limit.");
      return;
    }
    addCard({
      cardName: cardName.trim(),
      cardType,
      lastFour: lastFour.trim(),
      expiryDate: expiryDate.trim(),
      limit: Math.round(parsedLimit),
    });
    setCardName("");
    setLastFour("");
    setExpiryDate("");
    setLimitInput("");
    setErrorText("");
    setShowAddModal(false);
  };

  const getCardStyle = (variant: BankCard["variant"]) => {
    if (variant === "visa") {
      return { bg: theme.cardVisaBg, border: "rgba(168, 255, 90, 0.45)", label: "#a8ff5a" };
    }
    if (variant === "mastercard") {
      return { bg: theme.cardMcBg, border: "rgba(122, 198, 255, 0.34)", label: "#ff9e9e" };
    }
    return { bg: theme.cardAmexBg, border: "rgba(122, 198, 255, 0.38)", label: "#7ac6ff" };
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
            <Text style={[styles.eyebrow, { color: theme.accent }]}>CARDS</Text>
            <Text style={[styles.title, { color: theme.text }]}>Manage Cards</Text>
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

        {/* Styled Cards Stack */}
        <View style={styles.cardStack}>
          {cards.map((card) => {
            const palette = getCardStyle(card.variant);
            const usagePct = Math.min(100, Math.round((card.balance / Math.max(1, card.limit)) * 100));
            const isFrozen = card.status === "frozen";

            return (
              <View
                key={card.id}
                style={[
                  styles.bankCard,
                  {
                    backgroundColor: palette.bg,
                    borderColor: isFrozen ? "#475569" : palette.border,
                    opacity: isFrozen ? 0.68 : 1,
                  },
                ]}
              >
                <View style={styles.bankCardTop}>
                  <Text style={[styles.cardNameLabel, { color: palette.label }]}>
                    {card.cardName.toUpperCase()}
                  </Text>
                  <Text style={styles.cardBrand}>
                    {card.cardType.toUpperCase()}
                  </Text>
                </View>

                <Text style={styles.cardNumber}>•••• •••• {card.lastFour}</Text>

                <View style={styles.usageTrack}>
                  <View
                    style={[
                      styles.usageFill,
                      {
                        width: `${usagePct}%`,
                        backgroundColor: isFrozen ? "#94a3b8" : palette.label,
                      },
                    ]}
                  />
                </View>

                <View style={styles.bankCardBottom}>
                  <View style={styles.expiryRow}>
                    <Text style={styles.cardExpiry}>EXP {card.expiryDate}</Text>
                    <TouchableOpacity
                      onPress={() => toggleCardStatus(card.id)}
                      style={[
                        styles.statusPill,
                        {
                          backgroundColor: isFrozen
                            ? "rgba(255, 107, 107, 0.22)"
                            : "rgba(168, 255, 90, 0.16)",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: isFrozen ? "#ff9e9e" : "#a8ff5a" },
                        ]}
                      >
                        {isFrozen ? "FROZEN" : "ACTIVE"}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={[styles.cardBalance, { color: palette.label }]}>
                    {formatPeso(card.balance)} / {formatPeso(card.limit)}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Card Controls Card */}
        <View
          style={[
            styles.controlsCard,
            { backgroundColor: theme.surface, borderColor: theme.borderStrong },
          ]}
        >
          <Text style={[styles.controlsEyebrow, { color: theme.subtext }]}>CARD CONTROLS</Text>

          <View style={[styles.controlRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.controlLabel, { color: theme.textSecondary }]}>
              Contactless payment
            </Text>
            <Switch
              value={cardControls.contactlessPayment}
              onValueChange={() => toggleCardControl("contactlessPayment")}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={cardControls.contactlessPayment ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View style={[styles.controlRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.controlLabel, { color: theme.textSecondary }]}>
              Online shopping
            </Text>
            <Switch
              value={cardControls.onlineShopping}
              onValueChange={() => toggleCardControl("onlineShopping")}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={cardControls.onlineShopping ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View style={[styles.controlRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Text style={[styles.controlLabel, { color: theme.subtext }]}>
              International spend
            </Text>
            <Switch
              value={cardControls.internationalTransactions}
              onValueChange={() => toggleCardControl("internationalTransactions")}
              trackColor={{ false: theme.switchTrackOff, true: theme.accent }}
              thumbColor={
                cardControls.internationalTransactions ? theme.accentInk : theme.switchThumbOff
              }
            />
          </View>
        </View>
      </ScrollView>

      {/* Add Card Modal */}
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
              <Text style={[styles.modalTitle, { color: theme.text }]}>Add New Card</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Feather name="x" size={20} color={theme.subtext} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>CARD LABEL</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="e.g. Daily Debit"
              placeholderTextColor={theme.muted}
              value={cardName}
              onChangeText={setCardName}
            />

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>NETWORK</Text>
            <View style={styles.typeRow}>
              {CARD_TYPES.map((t) => {
                const active = cardType === t;
                return (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setCardType(t)}
                    style={[
                      styles.typePill,
                      {
                        backgroundColor: active ? theme.accentSoft : theme.canvasDeep,
                        borderColor: active ? theme.accent : theme.borderStrong,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.typeText,
                        { color: active ? theme.accent : theme.subtext },
                      ]}
                    >
                      {t === "American Express" ? "Amex" : t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.twoCol}>
              <View style={styles.halfCol}>
                <Text style={[styles.inputLabel, { color: theme.subtext }]}>LAST 4</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                      color: theme.text,
                    },
                  ]}
                  placeholder="8842"
                  placeholderTextColor={theme.muted}
                  maxLength={4}
                  keyboardType="numeric"
                  value={lastFour}
                  onChangeText={setLastFour}
                />
              </View>
              <View style={styles.halfCol}>
                <Text style={[styles.inputLabel, { color: theme.subtext }]}>EXPIRY</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                      color: theme.text,
                    },
                  ]}
                  placeholder="09/28"
                  placeholderTextColor={theme.muted}
                  maxLength={5}
                  value={expiryDate}
                  onChangeText={setExpiryDate}
                />
              </View>
            </View>

            <Text style={[styles.inputLabel, { color: theme.subtext }]}>CARD LIMIT (₱)</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="30000"
              placeholderTextColor={theme.muted}
              keyboardType="numeric"
              value={limitInput}
              onChangeText={setLimitInput}
            />

            {!!errorText && (
              <Text style={[styles.errorText, { color: theme.dangerText }]}>{errorText}</Text>
            )}

            <TouchableOpacity
              onPress={handleAddCard}
              style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.primaryBtnText, { color: theme.accentInk }]}>
                SAVE CARD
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
    marginBottom: 20,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.6,
    marginBottom: 3,
  },
  title: {
    fontSize: 28,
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
  cardStack: {
    gap: 14,
    marginBottom: 18,
  },
  bankCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 20,
  },
  bankCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  cardNameLabel: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    fontWeight: "700",
  },
  cardBrand: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#f5f8fb",
    letterSpacing: 0.6,
  },
  cardNumber: {
    fontFamily: Fonts.mono,
    fontSize: 20,
    letterSpacing: 2.2,
    color: "#f5f8fb",
    marginBottom: 14,
  },
  usageTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    overflow: "hidden",
    marginBottom: 14,
  },
  usageFill: {
    height: "100%",
    borderRadius: 3,
  },
  bankCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  expiryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardExpiry: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    color: "#9baab8",
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: {
    fontFamily: Fonts.mono,
    fontSize: 9.5,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  cardBalance: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: "700",
  },
  controlsCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
  },
  controlsEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  controlRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  controlLabel: {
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
    marginBottom: 16,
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
    paddingVertical: 11,
    fontSize: 15,
    marginBottom: 13,
  },
  typeRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 13,
  },
  typePill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: "center",
  },
  typeText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: "700",
  },
  twoCol: {
    flexDirection: "row",
    gap: 10,
  },
  halfCol: {
    flex: 1,
  },
  errorText: {
    fontSize: 12,
    marginBottom: 10,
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
