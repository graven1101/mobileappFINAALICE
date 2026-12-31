import { Platform } from "react-native";

const tintColorLight = "#3d9918";
const tintColorDark = "#a8ff5a";

export const Colors = {
  light: {
    text: "#111a23",
    background: "#f6f8f8",
    tint: tintColorLight,
    icon: "#516270",
    tabIconDefault: "#6c7c89",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#f5f8fb",
    background: "#0d141d",
    tint: tintColorDark,
    icon: "#9baab8",
    tabIconDefault: "#596776",
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'Plus Jakarta Sans', system-ui, sans-serif",
    mono: "'DM Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
});
