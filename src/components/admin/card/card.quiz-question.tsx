import { colors } from "@/constants/tokens";
import { EMPTY_GUID } from "@/constants/utils";
import { IAnswer, IQuestion } from "@/types/backend";
import { createEmptyAnswer } from "@/utils/quiz-content";
import { FontAwesome6 } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface IProps {
  question: IQuestion;
  questionIndex: number;
  onChange: (question: IQuestion) => void;
  onDelete: () => void;
}

const QuestionCard = ({
  question,
  questionIndex,
  onChange,
  onDelete,
}: IProps) => {
  const updateQuestion = (changes: Partial<IQuestion>) => {
    onChange({
      ...question,
      ...changes,
    });
  };

  const updateAnswer = (answerIndex: number, changes: Partial<IAnswer>) => {
    onChange({
      ...question,
      answers: question.answers.map((answer, index) =>
        index === answerIndex ? { ...answer, ...changes } : answer
      ),
    });
  };

  const handleTypeChange = (type: IQuestion["type"]) => {
    if (type === question.type) {
      return;
    }

    if (type === "Essay") {
      onChange({
        ...question,
        type,
        answers: [],
      });

      return;
    }

    if (type === "TrueFalse") {
      onChange({
        ...question,
        type,
        answers: [
          {
            id: EMPTY_GUID,
            text: "True",
            isCorrect: true,
          },
          {
            id: EMPTY_GUID,
            text: "False",
            isCorrect: false,
          },
        ],
      });

      return;
    }

    onChange({
      ...question,
      type,
      answers: [
        {
          id: EMPTY_GUID,
          text: "",
          isCorrect: true,
        },
        {
          id: EMPTY_GUID,
          text: "",
          isCorrect: false,
        },
      ],
    });
  };

  return (
    <View style={styles.questionCard}>
      <View style={styles.questionHeader}>
        <Text style={styles.questionNumber}>Question {questionIndex + 1}</Text>

        <TouchableOpacity onPress={onDelete}>
          <FontAwesome6 name="trash" size={14} color="#777" />
        </TouchableOpacity>
      </View>

      <TextInput
        value={question.text}
        onChangeText={(text) => updateQuestion({ text })}
        placeholder="Enter question"
        placeholderTextColor="#666"
        style={[styles.input, styles.multilineInput]}
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.label}>Question type</Text>

      <View style={styles.typeRow}>
        {(["MultipleChoice", "TrueFalse", "Essay"] as IQuestion["type"][]).map(
          (type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                question.type === type && styles.typeButtonActive,
              ]}
              onPress={() => handleTypeChange(type)}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  question.type === type && styles.typeButtonTextActive,
                ]}
              >
                {type === "MultipleChoice"
                  ? "Multiple Choice"
                  : type === "TrueFalse"
                  ? "True / False"
                  : "Essay"}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      {question.type !== "Essay" && (
        <View style={styles.answersSection}>
          <View style={styles.answersHeader}>
            <Text style={styles.label}>Answers</Text>

            {question.type === "MultipleChoice" && (
              <TouchableOpacity
                onPress={() =>
                  onChange({
                    ...question,
                    answers: [...question.answers, createEmptyAnswer()],
                  })
                }
              >
                <Text style={styles.addAnswerText}>+ Add answer</Text>
              </TouchableOpacity>
            )}
          </View>

          {question.answers.map((answer, answerIndex) => (
            <View
              key={
                answer.id && answer.id !== EMPTY_GUID
                  ? answer.id
                  : `answer-${answerIndex}`
              }
              style={styles.answerRow}
            >
              <TouchableOpacity
                style={[styles.radio, answer.isCorrect && styles.radioActive]}
                onPress={() => {
                  onChange({
                    ...question,
                    answers: question.answers.map((item, index) => ({
                      ...item,
                      isCorrect: index === answerIndex,
                    })),
                  });
                }}
              >
                {answer.isCorrect && <View style={styles.radioInner} />}
              </TouchableOpacity>

              <TextInput
                value={answer.text}
                onChangeText={(text) => updateAnswer(answerIndex, { text })}
                placeholder={`Answer ${answerIndex + 1}`}
                placeholderTextColor="#666"
                style={styles.answerInput}
                editable={question.type !== "TrueFalse"}
              />

              {question.type === "MultipleChoice" && (
                <TouchableOpacity
                  onPress={() => {
                    onChange({
                      ...question,
                      answers: question.answers.filter(
                        (_, index) => index !== answerIndex
                      ),
                    });
                  }}
                >
                  <FontAwesome6 name="trash" size={14} color="#777" />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      )}

      {question.type === "Essay" && (
        <View style={styles.essayNotice}>
          <FontAwesome6 name="pen" size={14} color="#b37feb" />

          <Text style={styles.essayNoticeText}>
            Essay questions do not have predefined answers.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    color: "#bbb",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#242424",
    borderWidth: 1,
    borderColor: "#343434",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: "#fff",
    fontSize: 14,
  },

  multilineInput: {
    minHeight: 90,
    textAlignVertical: "top",
  },

  questionCard: {
    backgroundColor: "#202020",
    borderRadius: 10,
    padding: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#303030",
  },

  questionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  questionNumber: {
    color: "#ddd",
    fontSize: 13,
    fontWeight: "700",
  },

  typeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },

  typeButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#3a3a3a",
    backgroundColor: "#252525",
  },

  typeButtonActive: {
    borderColor: colors.primary,
    backgroundColor: "#3a171a",
  },

  typeButtonText: {
    color: "#888",
    fontSize: 11,
    fontWeight: "600",
  },

  typeButtonTextActive: {
    color: colors.primary,
  },

  answersSection: {
    marginTop: 10,
  },

  answersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  addAnswerText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "600",
  },

  answerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 8,
  },

  radio: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666",
    alignItems: "center",
    justifyContent: "center",
  },

  radioActive: {
    borderColor: colors.primary,
  },

  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },

  answerInput: {
    flex: 1,
    backgroundColor: "#292929",
    borderWidth: 1,
    borderColor: "#363636",
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 9,
    color: "#fff",
    fontSize: 13,
  },

  essayNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: "#281d30",
    borderWidth: 1,
    borderColor: "#4b3159",
    borderRadius: 8,
    padding: 11,
    marginTop: 14,
  },

  essayNoticeText: {
    flex: 1,
    color: "#b37feb",
    fontSize: 12,
  },
});

export default QuestionCard;
