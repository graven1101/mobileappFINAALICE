# Budget Tracker

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?style=flat-square&logo=react&logoColor=0b1017)
![Expo](https://img.shields.io/badge/Expo-~54-000020?style=flat-square&logo=expo&logoColor=white)
![Expo Router](https://img.shields.io/badge/Expo_Router-~6.0-111923?style=flat-square&logo=expo&logoColor=a8ff5a)
![TypeScript](https://img.shields.io/badge/TypeScript-~5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Mobile App](https://img.shields.io/badge/Mobile_App-2026-a8ff5a?style=flat-square&labelColor=0b1017)

A personal finance and budget management mobile app built with **React Native**, **Expo Router**, and **TypeScript**, featuring animated spending analytics, category budget limits with smart alerts, savings goals, transaction tracking, and card management.

## Preview Showcase

### Overview & Category Limits
![Budget Tracker — Home overview and category budgeting preview](./docs/previews/budget-1.svg)

### Savings Goals & Card Controls
![Budget Tracker — Savings goals and card management preview](./docs/previews/budget-2.svg)

## Key Features

- **Home Overview (`app/home.tsx`)** — Animated monthly budget progress bar (75% visual target tracking), 4-week animated spending trend bar chart, and a recent transactions list.
- **Category Budgeting & Smart Alerts (`app/budgeting.tsx`)** — Category spending limits for Food & Dining, Transportation, Shopping, Entertainment, Health & Fitness, and Travel with animated usage bars, an add-budget modal, and smart alert toggles (low balance warning, budget exceeded alert, weekly summary report).
- **Transaction Tracking (`app/transaction.tsx`, `app/add.tsx`, `app/addAThome.tsx`)** — Weekly grouped transaction history, category filtering (`View All`, `Food`, `Shopping`, `Travel`, `Bill Payment`), and quick expense entry.
- **Savings Goals & Financial Progress (`app/goals.tsx`, `app/addGoals.tsx`, `app/progress.tsx`)** — Animated savings goal trackers (Emergency Fund, Vacation, New Laptop) and long-term financial milestone progress.
- **Card Management (`app/cards.tsx`)** — Manage multiple cards (Visa, Mastercard, American Express), track balances against limits, add new cards, and toggle card controls (contactless payment, online shopping, international transactions).
- **Account, Auth & Theme (`app/index.tsx`, `app/signUP.tsx`, `app/Account.tsx`, `app/password.tsx`, `app/more.tsx`, `context/ThemeContext.tsx`)** — Sign-in and sign-up screens, profile management, dark/light theme support, and custom bottom navigation (`components/NavBar.tsx`).

## Tech Stack

| Category | Packages / Versions |
| --- | --- |
| **Framework** | React Native `0.81.5`, React `19.1.0`, Expo `~54.0.33` |
| **Routing** | Expo Router `~6.0.23`, React Navigation Bottom Tabs `^7.4.0` |
| **Language** | TypeScript `~5.9.2` |
| **UI & Animation** | React Native Reanimated `~4.1.1`, React Native Gesture Handler `~2.28.0`, Expo Haptics `~15.0.8`, `@expo/vector-icons` `^15.0.3` |

## Project Structure

```text
mobileappFINAALICE/
├── app/
│   ├── _layout.tsx         # Root layout and Expo Router stack
│   ├── index.tsx           # Sign-in screen
│   ├── signUP.tsx          # Sign-up screen
│   ├── home.tsx            # Budget overview, 4-week chart & recent transactions
│   ├── budgeting.tsx       # Category limits & smart alert toggles
│   ├── transaction.tsx     # Weekly grouped transactions & category filters
│   ├── add.tsx             # Add transaction flow
│   ├── addAThome.tsx       # Quick expense entry from home
│   ├── goals.tsx           # Savings goals tracker
│   ├── addGoals.tsx        # Add savings goal flow
│   ├── progress.tsx        # Long-term financial milestone progress
│   ├── cards.tsx           # Card management & payment control toggles
│   ├── Account.tsx         # User profile management
│   ├── password.tsx        # Password & account settings
│   ├── more.tsx            # Settings hub & theme toggle
│   └── logout.tsx          # Logout screen
├── components/
│   ├── NavBar.tsx          # Custom bottom navigation bar
│   └── ui/                 # Shared UI primitives
├── context/
│   └── ThemeContext.tsx    # Dark / light theme provider
├── assets/
│   └── images/             # App icons, splash & branding assets
└── docs/
    └── previews/           # Showcase preview SVGs used in this README
```

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/graven1101-ship-it/mobileappFINAALICE.git
   cd mobileappFINAALICE
   ```

2. **Install dependencies**

   Using **bun**:
   ```bash
   bun install
   ```

   Or using **npm**:
   ```bash
   npm install
   ```

3. **Start the development server**

   Using **bun**:
   ```bash
   bun expo
   ```

   Or using **npm**:
   ```bash
   npx expo start
   ```

4. **Run on a platform**

   ```bash
   npm run android   # Android emulator or device
   npm run ios       # iOS simulator (macOS)
   npm run web       # Web browser
   ```

## Author

**Raven Vincent M. Gutierrez** — [@graven1101-ship-it](https://github.com/graven1101-ship-it)
