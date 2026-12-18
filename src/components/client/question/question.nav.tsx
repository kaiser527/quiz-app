import { colors } from "@/constants/tokens";
import { IContent, IQuestion, IUserAnswer } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import { forwardRef, useImperativeHandle, useRef } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export interface QuestionNavRef {
  scrollToQuestion: (index: number) => void;
}

interface QuizQuestionItem {
  question: IQuestion;
  content: IContent;
  questionNumber: number;
}

interface IProps {
  questions: QuizQuestionItem[];
  answers: Record<string, IUserAnswer>;
  currentQuestionIndex: number;
  onQuestionPress: (index: number) => void;
  showResult?: boolean;
}

const QuestionNav = forwardRef<QuestionNavRef, IProps>(
  (
    { questions, answers, currentQuestionIndex, onQuestionPress, showResult },
    ref
  ) => {
    const flatListRef = useRef<FlatList<QuizQuestionItem>>(null);

    const scrollToFirst = () => {
      if (!questions.length) return;

      flatListRef.current?.scrollToIndex({
        index: 0,
        animated: true,
        viewPosition: 0.5,
      });

      onQuestionPress(0);
    };

    const scrollToLast = () => {
      if (!questions.length) return;

      const lastIndex = questions.length - 1;

      flatListRef.current?.scrollToIndex({
        index: lastIndex,
        animated: true,
        viewPosition: 0.5,
      });

      onQuestionPress(lastIndex);
    };

    const scrollToQuestion = (index: number) => {
      if (index < 0 || index >= questions.length) return;

      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.5,
      });
    };

    useImperativeHandle(ref, () => ({
      scrollToQuestion,
    }));

    return (
      <View style={styles.questionNav}>
        <Pressable onPress={scrollToFirst} style={styles.navButton} hitSlop={6}>
          <FontAwesome6 name="angles-left" size={12} color="#888" />
        </Pressable>
        <FlatList
          ref={flatListRef}
          horizontal
          data={questions}
          keyExtractor={(item) => item.question.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.questionNavContent}
          onScrollToIndexFailed={(info) => {
            flatListRef.current?.scrollToOffset({
              offset: info.averageItemLength * info.index,
              animated: true,
            });
            setTimeout(() => {
              flatListRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
                viewPosition: 0.5,
              });
            }, 100);
          }}
          renderItem={({ item, index }) => {
            const answer = answers[item.question.id];
            const answered = !!answer;
            const active = index === currentQuestionIndex;
            const correct = showResult && answer?.isCorrect === true;
            const wrong = showResult && answer?.isCorrect === false;

            return (
              <Pressable
                onPress={() => {
                  onQuestionPress(index);
                  scrollToQuestion(index);
                }}
                style={[
                  styles.questionNumber,
                  answered && styles.questionNumberAnswered,
                  correct && styles.questionNumberCorrect,
                  wrong && styles.questionNumberWrong,
                  active && styles.questionNumberActive,
                ]}
              >
                {showResult && correct ? (
                  <FontAwesome6 name="check" size={11} color="#fff" />
                ) : showResult && wrong ? (
                  <FontAwesome6 name="xmark" size={11} color="#fff" />
                ) : answered && !active ? (
                  <FontAwesome6 name="check" size={10} color="#fff" />
                ) : (
                  <Text
                    style={[
                      styles.questionNumberText,
                      active && styles.questionNumberTextActive,
                    ]}
                  >
                    {item.questionNumber}
                  </Text>
                )}
              </Pressable>
            );
          }}
        />

        <Pressable onPress={scrollToLast} style={styles.navButton} hitSlop={6}>
          <FontAwesome6 name="angles-right" size={12} color="#888" />
        </Pressable>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  questionNav: {
    height: 62,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
    flexDirection: "row",
    alignItems: "center",
  },

  navButton: {
    width: 34,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 10,
    marginHorizontal: 5,
  },

  questionNavContent: {
    alignItems: "center",
    paddingHorizontal: 8,
    gap: 8,
  },

  questionNumberCorrect: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },

  questionNumberWrong: {
    backgroundColor: "#ef4444",
    borderColor: "#ef4444",
  },

  questionNumber: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },

  questionNumberActive: {
    backgroundColor: "#f59e0b",
    borderColor: "#f59e0b",
  },

  questionNumberAnswered: {
    backgroundColor: "rgba(82,196,26,0.14)",
    borderColor: "rgba(82,196,26,0.35)",
  },

  questionNumberText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "700",
  },

  questionNumberTextActive: {
    color: "#fff",
  },
});

export default QuestionNav;
