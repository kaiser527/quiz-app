import { colors } from "@/constants/tokens";
import { IUserAnswer } from "@/types/backend";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface IProps {
  answer: IUserAnswer;
  index: number;
  grade?: boolean;
  onGrade: (userAnswerId: string, isCorrect: boolean) => void;
}

interface IGradeButtonProps {
  label: string;
  icon: "check" | "xmark";
  selected: boolean;
  variant: "correct" | "incorrect";
  onPress: () => void;
}

const EssayCard = ({ answer, index, grade, onGrade }: IProps) => {
  const isGraded = grade !== undefined;
  const isCorrect = grade === true;
  const isIncorrect = grade === false;

  return (
    <View
      style={[
        styles.essayCard,
        isCorrect && styles.essayCardCorrect,
        isIncorrect && styles.essayCardIncorrect,
      ]}
    >
      <View style={styles.questionHeader}>
        <View style={styles.questionNumber}>
          <Text style={styles.questionNumberText}>{index + 1}</Text>
        </View>

        <View style={styles.questionHeaderContent}>
          <Text style={styles.questionLabel}>Essay Question</Text>

          {isGraded && (
            <View
              style={[
                styles.statusBadge,
                isCorrect
                  ? styles.statusBadgeCorrect
                  : styles.statusBadgeIncorrect,
              ]}
            >
              <FontAwesome6
                name={isCorrect ? "circle-check" : "circle-xmark"}
                size={11}
                color={isCorrect ? "#22c55e" : "#ef4444"}
              />

              <Text
                style={[
                  styles.statusText,
                  {
                    color: isCorrect ? "#22c55e" : "#ef4444",
                  },
                ]}
              >
                {isCorrect ? "Correct" : "Incorrect"}
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.questionBox}>
        <Text style={styles.questionText}>
          {answer.questionText ?? "Question"}
        </Text>
      </View>

      <View style={styles.answerSection}>
        <View style={styles.answerLabelRow}>
          <FontAwesome6 name="user" size={12} color="#888" />

          <Text style={styles.answerLabel}>Student's Answer</Text>
        </View>

        <View style={styles.answerBox}>
          <Text style={styles.answerText}>
            {answer.essayAnswer?.trim() || "No answer provided."}
          </Text>
        </View>
      </View>

      <View style={styles.gradeSection}>
        <Text style={styles.gradeLabel}>Assign grade</Text>

        <View style={styles.gradeButtons}>
          <GradeButton
            label="Correct"
            icon="check"
            selected={isCorrect}
            variant="correct"
            onPress={() => onGrade(answer.id, true)}
          />

          <GradeButton
            label="Incorrect"
            icon="xmark"
            selected={isIncorrect}
            variant="incorrect"
            onPress={() => onGrade(answer.id, false)}
          />
        </View>
      </View>
    </View>
  );
};

const GradeButton = ({
  label,
  icon,
  selected,
  variant,
  onPress,
}: IGradeButtonProps) => {
  const isCorrect = variant === "correct";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.gradeButton,
        selected &&
          (isCorrect ? styles.gradeButtonCorrect : styles.gradeButtonIncorrect),
        pressed && styles.gradeButtonPressed,
      ]}
    >
      <View
        style={[
          styles.gradeIcon,
          selected &&
            (isCorrect ? styles.gradeIconCorrect : styles.gradeIconIncorrect),
        ]}
      >
        <FontAwesome6
          name={icon}
          size={13}
          color={selected ? "#fff" : isCorrect ? "#22c55e" : "#ef4444"}
        />
      </View>

      <Text
        style={[
          styles.gradeButtonText,
          selected &&
            (isCorrect
              ? styles.gradeButtonTextCorrect
              : styles.gradeButtonTextIncorrect),
        ]}
      >
        {label}
      </Text>

      {selected && (
        <FontAwesome6
          name="circle-check"
          size={14}
          color={isCorrect ? "#22c55e" : "#ef4444"}
        />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  essayCard: {
    backgroundColor: "#181818",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 16,
    marginBottom: 14,
  },

  essayCardCorrect: {
    borderColor: "rgba(34, 197, 94, 0.35)",
  },

  essayCardIncorrect: {
    borderColor: "rgba(239, 68, 68, 0.35)",
  },

  questionHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  questionNumber: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}15`,
    borderWidth: 1,
    borderColor: `${colors.primary}25`,
    marginRight: 10,
  },

  questionNumberText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "800",
  },

  questionHeaderContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  questionLabel: {
    color: "#888",
    fontSize: 12,
    fontWeight: "600",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },

  statusBadgeCorrect: {
    backgroundColor: "rgba(34, 197, 94, 0.08)",
  },

  statusBadgeIncorrect: {
    backgroundColor: "rgba(239, 68, 68, 0.08)",
  },

  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },

  questionBox: {
    backgroundColor: "#202020",
    borderRadius: 13,
    padding: 13,
    marginTop: 14,
  },

  questionText: {
    color: "#eee",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
  },

  answerSection: {
    marginTop: 16,
  },

  answerLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  answerLabel: {
    color: "#888",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 7,
  },

  answerBox: {
    backgroundColor: "#141414",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#282828",
    padding: 14,
    minHeight: 80,
  },

  answerText: {
    color: "#ccc",
    fontSize: 13,
    lineHeight: 20,
  },

  gradeSection: {
    marginTop: 16,
  },

  gradeLabel: {
    color: "#888",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 8,
  },

  gradeButtons: {
    flexDirection: "row",
    gap: 10,
  },

  gradeButton: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#303030",
    backgroundColor: "#202020",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  gradeButtonCorrect: {
    backgroundColor: "rgba(34, 197, 94, 0.10)",
    borderColor: "rgba(34, 197, 94, 0.4)",
  },

  gradeButtonIncorrect: {
    backgroundColor: "rgba(239, 68, 68, 0.10)",
    borderColor: "rgba(239, 68, 68, 0.4)",
  },

  gradeButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },

  gradeIcon: {
    width: 24,
    height: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#292929",
  },

  gradeIconCorrect: {
    backgroundColor: "#22c55e",
  },

  gradeIconIncorrect: {
    backgroundColor: "#ef4444",
  },

  gradeButtonText: {
    color: "#aaa",
    fontSize: 13,
    fontWeight: "700",
  },

  gradeButtonTextCorrect: {
    color: "#22c55e",
  },

  gradeButtonTextIncorrect: {
    color: "#ef4444",
  },
});

export default EssayCard;
