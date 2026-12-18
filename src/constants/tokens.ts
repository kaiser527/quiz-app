import { IPoint } from "@/types/backend";

export const colors = {
  primary: "#fc3c44",
  background: "#000",
  text: "#fff",
  textMuted: "#9ca3af",
  icon: "#fff",
  maximumTrackTintColor: "rgba(255,255,255,0.4)",
  minimumTrackTintColor: "rgba(255,255,255,0.6)",
  inputColor: "rgba(255, 255, 255, 0.75)",
};

export const fontSize = {
  xs: 12.5,
  sm: 18,
  base: 22,
  lg: 30,
};

export const screenPadding = {
  horizontal: 24,
};

export const roleColors: Record<string, string> = {
  admin: "#d32029",
  user: "#52c41a",
  staff: "#722ed1",
};

export const quizTypeColors: Record<IPoint["type"], string> = {
  Reading: "#4DA6FF",
  Writing: "#A78BFA",
  Listening: "#34D399",
  Mixed: "#F59E0B",
  Grammar: "#F472B6",
};
