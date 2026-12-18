import { colors } from "@/constants/tokens";
import dayjs from "dayjs";
import { useEffect } from "react";
import { StyleSheet, Text } from "react-native";

interface IProps {
  expiresAt: string;
  remaining: number;
  setRemaining: (v: number) => void;
  disabled?: boolean;
}

const QuizCountdown = ({
  disabled,
  remaining,
  setRemaining,
  expiresAt,
}: IProps) => {
  const getRemaining = () =>
    Math.max(0, dayjs(expiresAt).valueOf() - Date.now());

  useEffect(() => {
    if (disabled) {
      setRemaining(0);
      return;
    }
    const update = () => {
      setRemaining(getRemaining());
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [expiresAt, disabled]);

  const totalSeconds = Math.floor(remaining / 1000);

  const hours = Math.floor(totalSeconds / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  const text =
    hours > 0
      ? `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
          .toString()
          .padStart(2, "0")}`
      : `${minutes}:${seconds.toString().padStart(2, "0")}`;

  const danger = remaining <= 60_000;

  return (
    <Text style={[styles.timerText, danger && styles.timerTextDanger]}>
      {text}
    </Text>
  );
};

const styles = StyleSheet.create({
  timerText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },

  timerTextDanger: {
    color: colors.primary,
  },
});

export default QuizCountdown;
