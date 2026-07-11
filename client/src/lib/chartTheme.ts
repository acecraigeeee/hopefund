import { useTheme } from "../context/ThemeContext";

// Categorical slots validated with the dataviz palette checker against
// surfaces #faf9f6 (light) and #131a16 (dark). Fixed order — never cycled.
const light = {
  series: ["#1baf7a", "#2a78d6", "#eda100", "#4a3aa7"],
  grid: "#e1e0d9",
  axis: "#898781",
  ink: "#0b0b0b",
  tooltipBg: "#ffffff",
  tooltipBorder: "rgba(11,11,11,0.1)",
};

const dark = {
  series: ["#199e70", "#3987e5", "#c98500", "#9085e9"],
  grid: "#2c2c2a",
  axis: "#898781",
  ink: "#ffffff",
  tooltipBg: "#1f2823",
  tooltipBorder: "rgba(255,255,255,0.1)",
};

export function useChartTheme() {
  const { dark: isDark } = useTheme();
  return isDark ? dark : light;
}
