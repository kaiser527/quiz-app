import { colors } from "@/constants/tokens";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

interface IProps {
  visible: boolean;
  hasEssayQuestions: boolean;
  correctCount?: number;
  totalQuestions: number;
  score?: number;
  onClose: () => void;
}

const QuestionResultModal = ({
  visible,
  hasEssayQuestions,
  correctCount = 0,
  totalQuestions,
  score = 0,
  onClose,
}: IProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Icon */}
          <View
            style={[
              styles.iconContainer,
              hasEssayQuestions && styles.iconContainerWaiting,
            ]}
          >
            <FontAwesome6
              name={hasEssayQuestions ? "hourglass-half" : "circle-check"}
              size={30}
              color={hasEssayQuestions ? "#f59e0b" : "#22c55e"}
            />
          </View>

          {/* Title */}
          <Text style={styles.title}>
            {hasEssayQuestions ? "Quiz Submitted" : "Quiz Completed"}
          </Text>

          {/* Description */}
          {hasEssayQuestions ? (
            <>
              <Text style={styles.description}>
                Your quiz has been submitted successfully.
              </Text>

              <View style={styles.infoBox}>
                <FontAwesome6 name="user-check" size={18} color="#f59e0b" />

                <Text style={styles.infoText}>
                  Your essay answers will be reviewed by our staff. Your final
                  score will be available once grading is complete.
                </Text>
              </View>
            </>
          ) : (
            <>
              {/* Score */}
              <View style={styles.scoreContainer}>
                <Text style={styles.score}>{score}%</Text>
                <Text style={styles.scoreLabel}>Your Score</Text>
              </View>

              {/* Result */}
              <View style={styles.resultRow}>
                <View style={styles.resultItem}>
                  <Text style={styles.resultValue}>{correctCount}</Text>
                  <Text style={styles.resultLabel}>Correct</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.resultItem}>
                  <Text style={styles.resultValue}>{totalQuestions}</Text>
                  <Text style={styles.resultLabel}>Questions</Text>
                </View>
              </View>
            </>
          )}

          {/* Button */}
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>
              {hasEssayQuestions ? "Continue" : "View Results"}
            </Text>

            <FontAwesome6 name="arrow-right" size={14} color="#fff" />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.72)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  modal: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#181818",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#292929",
    alignItems: "center",
  },

  iconContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(34, 197, 94, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(34, 197, 94, 0.2)",
    marginBottom: 18,
  },

  iconContainerWaiting: {
    backgroundColor: "rgba(245, 158, 11, 0.12)",
    borderColor: "rgba(245, 158, 11, 0.2)",
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },

  description: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 18,
  },

  scoreContainer: {
    alignItems: "center",
    marginVertical: 10,
  },

  score: {
    color: colors.primary,
    fontSize: 48,
    fontWeight: "800",
    lineHeight: 56,
  },

  scoreLabel: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },

  resultRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#202020",
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 16,
    marginBottom: 22,
  },

  resultItem: {
    flex: 1,
    alignItems: "center",
  },

  resultValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  resultLabel: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 4,
  },

  divider: {
    width: 1,
    height: 32,
    backgroundColor: "#383838",
  },

  infoBox: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.16)",
    borderRadius: 14,
    padding: 14,
    marginTop: 6,
    marginBottom: 22,
  },

  infoText: {
    flex: 1,
    color: "#c9c9c9",
    fontSize: 13,
    lineHeight: 19,
  },

  button: {
    width: "100%",
    height: 50,
    borderRadius: 14,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});

export default QuestionResultModal;
