import React, { useEffect, useRef } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import NavBar from "../components/NavBar";
import { useTheme } from "../context/ThemeContext";
import { formatPeso, useFinance } from "../context/FinanceContext";
import { Fonts } from "../constants/theme";

export default function GoalsScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { goals } = useFinance();

  const progressMap = useRef<Record<string, Animated.Value>>({}).current;

  useEffect(() => {
    const animations = goals.map((g) => {
      if (!progressMap[g.id]) {
        progressMap[g.id] = new Animated.Value(0);
      }
      const pct = Math.min(100, (g.saved / Math.max(1, g.target)) * 100);
      return Animated.timing(progressMap[g.id], {
        toValue: pct,
        duration: 900,
        useNativeDriver: false,
      });
    });
    Animated.stagger(90, animations).start();
  }, [goals, progressMap]);

  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: theme.secondary }]}>SAVINGS</Text>
          <Text style={[styles.title, { color: theme.text }]}>Savings Goals</Text>
          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Saved {formatPeso(totalSaved)} of {formatPeso(totalTarget)} across {goals.length} active targets
          </Text>
        </View>

        {/* Goal Cards */}
        <View style={styles.list}>
          {goals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.saved / Math.max(1, goal.target)) * 100));
            if (!progressMap[goal.id]) {
              progressMap[goal.id] = new Animated.Value(pct);
            }
            const widthInterpolated = progressMap[goal.id].interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            });
            const accentColor = goal.color === "#7ac6ff" ? theme.secondary : theme.accent;
            const isHighlighted = goal.color !== "#7ac6ff";

            return (
              <View
                key={goal.id}
                style={[
                  styles.goalCard,
                  {
                    backgroundColor: theme.surface,
                    borderColor: isHighlighted ? theme.accentBorder : theme.borderStrong,
                  },
                ]}
              >
                <View style={styles.goalTopRow}>
                  <Text
                    style={[
                      styles.goalTag,
                      { color: isHighlighted ? theme.accent : theme.subtext },
                    ]}
                  >
                    {goal.tag}
                  </Text>
                  <Text style={[styles.goalPercent, { color: accentColor }]}>{pct}%</Text>
                </View>

                <Text style={[styles.goalName, { color: theme.text }]}>{goal.name}</Text>
                <Text style={[styles.goalSaved, { color: theme.subtext }]}>
                  Saved {formatPeso(goal.saved)} / {formatPeso(goal.target)}
                </Text>

                <View style={[styles.track, { backgroundColor: theme.border }]}>
                  <Animated.View
                    style={[
                      styles.fill,
                      { width: widthInterpolated, backgroundColor: accentColor },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>

        {/* Add New Goal CTA */}
        <TouchableOpacity
          onPress={() => router.push("/addGoals")}
          activeOpacity={0.86}
          style={[styles.ctaButton, { backgroundColor: theme.accent }]}
        >
          <Text style={[styles.ctaText, { color: theme.accentInk }]}>+ ADD NEW GOAL</Text>
        </TouchableOpacity>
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
    paddingTop: 14,
    paddingBottom: 118,
  },
  header: {
    marginBottom: 20,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.6,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.6,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
  },
  list: {
    gap: 14,
    marginBottom: 20,
  },
  goalCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 20,
  },
  goalTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  goalTag: {
    fontFamily: Fonts.mono,
    fontSize: 10.5,
    letterSpacing: 1.4,
    fontWeight: "600",
  },
  goalPercent: {
    fontFamily: Fonts.mono,
    fontSize: 15,
    fontWeight: "700",
  },
  goalName: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  goalSaved: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    marginBottom: 14,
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
  ctaButton: {
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    fontFamily: Fonts.mono,
    fontSize: 12.5,
    fontWeight: "700",
    letterSpacing: 1.6,
  },
});
