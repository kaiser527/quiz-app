import { colors } from "@/constants/tokens";
import { IQuestion, IUserAnswer } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface IProps {
  question: IQuestion;
  currentAnswer?: IUserAnswer;
  disabled?: boolean;
  onSelectAnswer: (question: IQuestion, answerId: string) => void;
  onSaveEssay: (question: IQuestion, text: string) => void;
  showResult?: boolean;
}

const QuestionAnswerOptions = ({
  question,
  currentAnswer,
  onSelectAnswer,
  onSaveEssay,
  disabled,
  showResult,
}: IProps) => {
  if (question.type === "Essay") {
    const correct = showResult && currentAnswer?.isCorrect === true;
    const wrong = showResult && currentAnswer?.isCorrect === false;

    return (
      <TextInput
        editable={!disabled}
        value={currentAnswer?.essayAnswer ?? ""}
        onChangeText={(text) => onSaveEssay(question, text)}
        placeholder="Write your answer..."
        placeholderTextColor="#666"
        multiline
        textAlignVertical="top"
        style={[
          styles.essayInput,
          correct && styles.essayInputCorrect,
          wrong && styles.essayInputWrong,
        ]}
      />
    );
  }

  return (
    <View style={styles.answers}>
      {question.answers.map((answer, index) => {
        const selected = currentAnswer?.selectedAnswerId === answer.id;
        const correct =
          showResult && selected && currentAnswer?.isCorrect === true;
        const wrong =
          showResult && selected && currentAnswer?.isCorrect === false;

        return (
          <Pressable
            disabled={disabled}
            key={answer.id}
            onPress={() => onSelectAnswer(question, answer.id)}
            style={({ pressed }) => [
              styles.answerCard,

              selected && !showResult && styles.answerCardSelected,

              correct && styles.answerCardCorrect,

              wrong && styles.answerCardWrong,

              pressed && styles.answerCardPressed,
            ]}
          >
            <View
              style={[
                styles.answerLetter,
                selected && !showResult && styles.answerLetterSelected,
                correct && styles.answerLetterCorrect,
                wrong && styles.answerLetterWrong,
              ]}
            >
              <Text
                style={[
                  styles.answerLetterText,

                  selected && !showResult && styles.answerLetterTextSelected,

                  (correct || wrong) && styles.answerLetterTextResult,
                ]}
              >
                {String.fromCharCode(65 + index)}
              </Text>
            </View>

            <Text
              style={[
                styles.answerText,
                selected && !showResult && styles.answerTextSelected,
                correct && styles.answerTextCorrect,
                wrong && styles.answerTextWrong,
              ]}
            >
              {answer.text}
            </Text>

            {correct && (
              <View style={styles.selectedIcon}>
                <FontAwesome6 name="circle-check" size={18} color="#22c55e" />
              </View>
            )}

            {wrong && (
              <View style={styles.selectedIcon}>
                <FontAwesome6 name="circle-xmark" size={18} color="#ef4444" />
              </View>
            )}

            {!showResult && selected && (
              <View style={styles.selectedIcon}>
                <FontAwesome6
                  name="circle-check"
                  size={18}
                  color={colors.primary}
                />
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  answers: {
    gap: 12,
  },

  essayInputCorrect: {
    backgroundColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "#22c55e",
    color: "#fff",
  },

  essayInputWrong: {
    backgroundColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "#ef4444",
    color: "#fff",
  },

  answerCardCorrect: {
    backgroundColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "#22c55e",
  },

  answerCardWrong: {
    backgroundColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "#ef4444",
  },

  answerLetterCorrect: {
    backgroundColor: "#22c55e",
  },

  answerLetterWrong: {
    backgroundColor: "#ef4444",
  },

  answerLetterTextResult: {
    color: "#fff",
  },

  answerTextCorrect: {
    color: "#fff",
    fontWeight: "600",
  },

  answerTextWrong: {
    color: "#fff",
    fontWeight: "600",
  },

  answerCard: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 17,
    paddingHorizontal: 13,
    paddingVertical: 12,
  },

  answerCardPressed: {
    transform: [{ scale: 0.985 }],
  },

  answerCardSelected: {
    backgroundColor: "#251416",
    borderColor: colors.primary,
  },

  answerLetter: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    justifyContent: "center",
  },

  answerLetterSelected: {
    backgroundColor: colors.primary,
  },

  answerLetterText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "800",
  },

  answerLetterTextSelected: {
    color: "#fff",
  },

  answerText: {
    flex: 1,
    color: "#ddd",
    fontSize: 15,
    lineHeight: 21,
    marginLeft: 13,
  },

  answerTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },

  selectedIcon: {
    marginLeft: 10,
  },

  essayInput: {
    minHeight: 220,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 17,
    padding: 16,
    color: colors.text,
    fontSize: 15,
    lineHeight: 23,
  },
});

export default QuestionAnswerOptions;
