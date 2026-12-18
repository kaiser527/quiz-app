import QuizCountdown from "@/components/client/quiz/quiz.countdown";
import { colors } from "@/constants/tokens";
import { FontAwesome6 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface IProps {
  answeredCount: number;
  totalQuestions: number;
  remaining: number;
  setRemaining: React.Dispatch<React.SetStateAction<number>>;
  expiresAt: string;
  disabled?: boolean;
}

const QuestionHeader = ({
  answeredCount,
  totalQuestions,
  remaining,
  setRemaining,
  expiresAt,
  disabled,
}: IProps) => {
  const router = useRouter();

  return (
    <View style={styles.header}>
      <Pressable style={styles.headerButton} onPress={() => router.back()}>
        <FontAwesome6 name="arrow-left" size={17} color={colors.text} />
      </Pressable>

      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Quiz
        </Text>

        <Text style={styles.headerSubtitle}>
          {answeredCount}/{totalQuestions} answered
        </Text>
      </View>

      <View style={styles.timer}>
        <FontAwesome6 name="clock" size={13} color={colors.primary} />
        <QuizCountdown
          setRemaining={setRemaining}
          remaining={remaining}
          expiresAt={expiresAt}
          disabled={disabled}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 72,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.07)",
  },

  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },

  headerCenter: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },

  headerSubtitle: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 2,
  },

  timer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "rgba(252,60,68,0.1)",
    borderWidth: 1,
    borderColor: "rgba(252,60,68,0.2)",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 12,
  },
});

export default QuestionHeader;
