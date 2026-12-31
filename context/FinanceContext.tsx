import React, { createContext, useContext, useState, ReactNode, useMemo } from "react";

export function formatPeso(amount: number, showDecimals = false): string {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString("en-PH", {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });
  return `₱${formatted}`;
}

export interface TransactionItem {
  id: string;
  code: string;
  category: string;
  type: "expense" | "income";
  amount: number;
  date: string;
  week: string;
  accent: string;
  note?: string;
  payment?: string;
}

export interface WeeklyBar {
  label: string;
  amount: number;
  barHeight: number;
  highlight: boolean;
}

export interface BudgetCategory {
  id: string;
  category: string;
  limit: number;
  spent: number;
  color: string;
}

export interface AlertSettings {
  lowBalance: boolean;
  budgetExceeded: boolean;
  weeklyReport: boolean;
}

export interface SavingsGoal {
  id: string;
  tag: string;
  name: string;
  target: number;
  saved: number;
  deadline: string;
  priority: "High" | "Medium" | "Low";
  color: string;
}

export interface BankCard {
  id: string;
  cardName: string;
  cardType: "Visa" | "Mastercard" | "American Express";
  lastFour: string;
  expiryDate: string;
  balance: number;
  limit: number;
  status: "active" | "frozen";
  variant: "visa" | "mastercard" | "amex";
}

export interface CardControls {
  contactlessPayment: boolean;
  onlineShopping: boolean;
  internationalTransactions: boolean;
}

export interface MilestoneItem {
  id: string;
  milestone: string;
  target: number;
  current: number;
  deadline: string;
  priority: "high" | "medium" | "low";
  code: string;
  color: string;
}

export interface UserProfile {
  name: string;
  initials: string;
  email: string;
  phone: string;
  location: string;
}

interface FinanceContextType {
  monthlyLimit: number;
  setMonthlyLimit: (limit: number) => void;
  totalSpent: number;
  transactions: TransactionItem[];
  addTransaction: (tx: Omit<TransactionItem, "id" | "code" | "accent" | "week">) => void;
  weeklySpending: WeeklyBar[];
  budgets: BudgetCategory[];
  addBudget: (category: string, limit: number) => void;
  deleteBudget: (id: string) => void;
  alerts: AlertSettings;
  toggleAlert: (key: keyof AlertSettings) => void;
  goals: SavingsGoal[];
  addGoal: (goal: Omit<SavingsGoal, "id" | "tag" | "color">) => void;
  cards: BankCard[];
  addCard: (card: Omit<BankCard, "id" | "balance" | "status" | "variant">) => void;
  toggleCardStatus: (id: string) => void;
  cardControls: CardControls;
  toggleCardControl: (key: keyof CardControls) => void;
  milestones: MilestoneItem[];
  addMilestone: (m: Omit<MilestoneItem, "id" | "current" | "code" | "color">) => void;
  profile: UserProfile;
  updateProfile: (patch: Partial<Pick<UserProfile, "name" | "email" | "phone" | "location">>) => void;
}

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  { id: "t1", code: "TR", category: "Travel", type: "expense", amount: 10000, date: "28-11-23", week: "This Week", accent: "#a8ff5a", payment: "Primary Card" },
  { id: "t2", code: "FD", category: "Food", type: "expense", amount: 2000, date: "24-11-23", week: "Last Week", accent: "#7ac6ff", payment: "Savings Card" },
  { id: "t3", code: "SH", category: "Shopping", type: "expense", amount: 3000, date: "23-11-23", week: "Last Week", accent: "#a8ff5a", payment: "Primary Card" },
  { id: "t4", code: "GR", category: "Groceries", type: "expense", amount: 4500, date: "22-11-23", week: "Last Week", accent: "#ffd93d", payment: "Cash" },
  { id: "t5", code: "DN", category: "Dining Out", type: "expense", amount: 1200, date: "21-11-23", week: "Last Week", accent: "#7ac6ff", payment: "Primary Card" },
  { id: "t6", code: "BP", category: "Bill Payment", type: "expense", amount: 1500, date: "20-11-23", week: "Earlier", accent: "#ff6b6b", payment: "Bank Transfer" },
  { id: "t7", code: "RC", category: "Recharge", type: "expense", amount: 1500, date: "17-11-23", week: "Earlier", accent: "#4ecdc4", payment: "E-Wallet" },
  { id: "t8", code: "MN", category: "Maintenance", type: "expense", amount: 1100, date: "13-11-23", week: "Earlier", accent: "#9baab8", payment: "Cash" },
];

const INITIAL_WEEKLY: WeeklyBar[] = [
  { label: "W1", amount: 5200, barHeight: 62, highlight: false },
  { label: "W2", amount: 8600, barHeight: 96, highlight: true },
  { label: "W3", amount: 7400, barHeight: 82, highlight: true },
  { label: "W4", amount: 5800, barHeight: 68, highlight: false },
];

const INITIAL_BUDGETS: BudgetCategory[] = [
  { id: "b1", category: "Food & Dining", limit: 5000, spent: 3200, color: "#ff6b6b" },
  { id: "b2", category: "Transportation", limit: 8000, spent: 4500, color: "#4ecdc4" },
  { id: "b3", category: "Shopping", limit: 10000, spent: 7200, color: "#ffd93d" },
  { id: "b4", category: "Entertainment", limit: 3000, spent: 1800, color: "#a8ff5a" },
  { id: "b5", category: "Health & Fitness", limit: 4000, spent: 2000, color: "#6bcb77" },
  { id: "b6", category: "Travel", limit: 15000, spent: 6100, color: "#7ac6ff" },
];

const INITIAL_GOALS: SavingsGoal[] = [
  { id: "g1", tag: "PRIORITY · 01", name: "Emergency Fund", target: 10000, saved: 3500, deadline: "Dec 2026", priority: "High", color: "#a8ff5a" },
  { id: "g2", tag: "TRAVEL · 02", name: "Vacation to Bali", target: 5000, saved: 1200, deadline: "Aug 2026", priority: "Medium", color: "#7ac6ff" },
  { id: "g3", tag: "UPGRADE · 03", name: "New Laptop", target: 1500, saved: 750, deadline: "Jun 2026", priority: "High", color: "#a8ff5a" },
];

const INITIAL_CARDS: BankCard[] = [
  { id: "c1", cardName: "Primary Card", cardType: "Visa", lastFour: "4242", expiryDate: "12/26", balance: 25000, limit: 50000, status: "active", variant: "visa" },
  { id: "c2", cardName: "Savings Card", cardType: "Mastercard", lastFour: "5555", expiryDate: "08/27", balance: 45000, limit: 50000, status: "active", variant: "mastercard" },
  { id: "c3", cardName: "Travel Card", cardType: "American Express", lastFour: "3782", expiryDate: "03/28", balance: 12000, limit: 30000, status: "active", variant: "amex" },
];

const INITIAL_MILESTONES: MilestoneItem[] = [
  { id: "m1", milestone: "Emergency Fund", target: 100000, current: 75000, deadline: "Dec 2026", priority: "high", code: "EF", color: "#a8ff5a" },
  { id: "m2", milestone: "Home Down Payment", target: 500000, current: 250000, deadline: "Jun 2027", priority: "high", code: "HD", color: "#7ac6ff" },
  { id: "m3", milestone: "Car Purchase", target: 300000, current: 180000, deadline: "Mar 2027", priority: "medium", code: "CP", color: "#ffd93d" },
  { id: "m4", milestone: "Vacation Fund", target: 150000, current: 95000, deadline: "Aug 2026", priority: "low", code: "VF", color: "#4ecdc4" },
];

const PALETTE_CYCLE = ["#a8ff5a", "#7ac6ff", "#4ecdc4", "#ffd93d", "#ff6b6b", "#6bcb77"];

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RG";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function makeCode(category: string): string {
  const clean = category.replace(/[^a-zA-Z]/g, "").toUpperCase();
  return (clean.slice(0, 2) || "TX").padEnd(2, "X");
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [monthlyLimit, setMonthlyLimitState] = useState(33000);
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [weeklySpending] = useState<WeeklyBar[]>(INITIAL_WEEKLY);
  const [budgets, setBudgets] = useState<BudgetCategory[]>(INITIAL_BUDGETS);
  const [alerts, setAlerts] = useState<AlertSettings>({
    lowBalance: true,
    budgetExceeded: true,
    weeklyReport: true,
  });
  const [goals, setGoals] = useState<SavingsGoal[]>(INITIAL_GOALS);
  const [cards, setCards] = useState<BankCard[]>(INITIAL_CARDS);
  const [cardControls, setCardControls] = useState<CardControls>({
    contactlessPayment: true,
    onlineShopping: true,
    internationalTransactions: false,
  });
  const [milestones, setMilestones] = useState<MilestoneItem[]>(INITIAL_MILESTONES);
  const [profile, setProfile] = useState<UserProfile>({
    name: "Raven Gutierrez",
    initials: "RG",
    email: "graven1101@gmail.com",
    phone: "0963-187-7441",
    location: "Quezon City, Philippines",
  });

  const totalSpent = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const setMonthlyLimit = (limit: number) => {
    if (Number.isFinite(limit) && limit > 0) {
      setMonthlyLimitState(Math.round(limit));
    }
  };

  const addTransaction = (tx: Omit<TransactionItem, "id" | "code" | "accent" | "week">) => {
    const newItem: TransactionItem = {
      ...tx,
      id: `t-${Date.now()}`,
      code: makeCode(tx.category),
      week: "This Week",
      accent: tx.type === "income" ? "#a8ff5a" : PALETTE_CYCLE[transactions.length % PALETTE_CYCLE.length],
    };
    setTransactions((prev) => [newItem, ...prev]);

    if (tx.type === "expense") {
      setBudgets((prev) =>
        prev.map((b) =>
          b.category.toLowerCase().includes(tx.category.toLowerCase()) ||
          tx.category.toLowerCase().includes(b.category.split(" ")[0].toLowerCase())
            ? { ...b, spent: b.spent + tx.amount }
            : b
        )
      );
    }
  };

  const addBudget = (category: string, limit: number) => {
    const nextColor = PALETTE_CYCLE[budgets.length % PALETTE_CYCLE.length];
    setBudgets((prev) => [
      ...prev,
      { id: `b-${Date.now()}`, category: category.trim(), limit, spent: 0, color: nextColor },
    ]);
  };

  const deleteBudget = (id: string) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
  };

  const toggleAlert = (key: keyof AlertSettings) => {
    setAlerts((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const addGoal = (goal: Omit<SavingsGoal, "id" | "tag" | "color">) => {
    const indexStr = String(goals.length + 1).padStart(2, "0");
    const tagPrefix = goal.priority === "High" ? "PRIORITY" : goal.priority === "Medium" ? "TARGET" : "SAVINGS";
    const color = goals.length % 2 === 0 ? "#a8ff5a" : "#7ac6ff";
    setGoals((prev) => [
      ...prev,
      { ...goal, id: `g-${Date.now()}`, tag: `${tagPrefix} · ${indexStr}`, color },
    ]);
  };

  const addCard = (card: Omit<BankCard, "id" | "balance" | "status" | "variant">) => {
    const variant: BankCard["variant"] =
      card.cardType === "Mastercard"
        ? "mastercard"
        : card.cardType === "American Express"
        ? "amex"
        : "visa";
    setCards((prev) => [
      ...prev,
      { ...card, id: `c-${Date.now()}`, balance: 0, status: "active", variant },
    ]);
  };

  const toggleCardStatus = (id: string) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === "active" ? "frozen" : "active" } : c
      )
    );
  };

  const toggleCardControl = (key: keyof CardControls) => {
    setCardControls((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const addMilestone = (m: Omit<MilestoneItem, "id" | "current" | "code" | "color">) => {
    setMilestones((prev) => [
      ...prev,
      {
        ...m,
        id: `m-${Date.now()}`,
        current: 0,
        code: makeCode(m.milestone),
        color: PALETTE_CYCLE[prev.length % PALETTE_CYCLE.length],
      },
    ]);
  };

  const updateProfile = (patch: Partial<Pick<UserProfile, "name" | "email" | "phone" | "location">>) => {
    setProfile((prev) => {
      const nextName = patch.name ?? prev.name;
      return { ...prev, ...patch, name: nextName, initials: makeInitials(nextName) };
    });
  };

  return (
    <FinanceContext.Provider
      value={{
        monthlyLimit,
        setMonthlyLimit,
        totalSpent,
        transactions,
        addTransaction,
        weeklySpending,
        budgets,
        addBudget,
        deleteBudget,
        alerts,
        toggleAlert,
        goals,
        addGoal,
        cards,
        addCard,
        toggleCardStatus,
        cardControls,
        toggleCardControl,
        milestones,
        addMilestone,
        profile,
        updateProfile,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) {
    throw new Error("useFinance must be used within FinanceProvider");
  }
  return ctx;
}
