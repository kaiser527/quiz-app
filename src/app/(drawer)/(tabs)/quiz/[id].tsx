import QuestionAnswerOptions from "@/components/client/question/question.answer-option";
import QuestionContent from "@/components/client/question/question.content";
import QuestionFooter from "@/components/client/question/question.footer";
import QuestionHeader from "@/components/client/question/question.header";
import QuestionNav, {
  QuestionNavRef,
} from "@/components/client/question/question.nav";
import QuestionResultModal from "@/components/client/question/question.result-modal";
import { message } from "@/components/share/message-provider";
import { colors } from "@/constants/tokens";
import { useFetchQuizContentsQuery } from "@/redux/api/quizContentApi";
import {
  useFetchUserAnswersQuery,
  useSubmitQuizHistoryMutation,
  useUpsertUserAnswersMutation,
} from "@/redux/api/quizHistory";
import { IContent, IQuestion, IUserAnswer } from "@/types/backend";
import { skipToken } from "@reduxjs/toolkit/query";
import dayjs from "dayjs";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface QuizQuestionItem {
  question: IQuestion;
  content: IContent;
  questionNumber: number;
}

const QuizQuestionScreen = () => {
  const { id, historyId, expiresAt, isComplete, score } = useLocalSearchParams<{
    id: string;
    historyId: string;
    expiresAt: string;
    isComplete: string;
    score: string;
  }>();

  const isQuizComplete = isComplete === "true";
  const quizScore = score === "" || score === undefined ? null : Number(score);

  const getRemaining = () =>
    Math.max(0, dayjs(expiresAt).valueOf() - Date.now());

  const { data: dataContent, isLoading: isLoadingContent } =
    useFetchQuizContentsQuery(id || skipToken);

  const { data: dataAnswer, isLoading: isLoadingAnswer } =
    useFetchUserAnswersQuery(historyId || skipToken);

  const [upsertUserAnswer] = useUpsertUserAnswersMutation();
  const [submit, { isLoading }] = useSubmitQuizHistoryMutation();

  const quizContents = dataContent?.result ?? [];
  const serverAnswers = dataAnswer?.result ?? [];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, IUserAnswer>>({});
  const [remaining, setRemaining] = useState(getRemaining);
  const [isSubmitted, setIsSubmitted] = useState(isQuizComplete);
  const [showResultModal, setShowResultModal] = useState(false);
  const [resultCorrectCount, setResultCorrectCount] = useState(0);
  const [resultScore, setResultScore] = useState<number | null>(quizScore);

  const hasSubmittedRef = useRef(false);
  const questionNavRef = useRef<QuestionNavRef>(null);

  const questions = useMemo<QuizQuestionItem[]>(() => {
    let number = 1;

    return quizContents.flatMap((content) =>
      content.questions.map((question) => ({
        question,
        content,
        questionNumber: number++,
      }))
    );
  }, [quizContents]);

  useEffect(() => {
    if (!serverAnswers.length) return;
    const map: Record<string, IUserAnswer> = {};
    serverAnswers.forEach((answer) => {
      map[answer.questionId] = answer;
    });
    setAnswers(map);
  }, [serverAnswers]);

  useEffect(() => {
    if (remaining <= 0 && !isQuizComplete && !isSubmitted) {
      handleSubmit();
    }
  }, [remaining, isQuizComplete, isSubmitted]);

  useEffect(() => {
    questionNavRef.current?.scrollToQuestion(currentQuestionIndex);
  }, [currentQuestionIndex]);

  const currentItem = questions[currentQuestionIndex];

  const currentAnswer = currentItem
    ? answers[currentItem.question.id]
    : undefined;

  const answeredCount = questions.filter(
    (item) => answers[item.question.id]
  ).length;

  const hasEssayQuestions = questions.some(
    (item) => item.question.type === "Essay"
  );

  const showResult = isSubmitted && resultScore !== null;

  const selectAnswer = async (question: IQuestion, answerId: string) => {
    if (!historyId) return;

    const previous = answers[question.id];

    const nextAnswer: IUserAnswer = {
      id: previous?.id ?? "",
      quizHistoryId: historyId,
      questionId: question.id,
      selectedAnswerId: answerId,
      essayAnswer: null,
      isCorrect: null,
    };

    setAnswers((prev) => ({
      ...prev,
      [question.id]: nextAnswer,
    }));

    try {
      await upsertUserAnswer({
        quizHistoryId: historyId,
        questionId: question.id,
        selectedAnswerId: answerId,
        essayAnswer: null,
      }).unwrap();
    } catch {
      setAnswers((prev) => {
        const next = { ...prev };
        if (previous) {
          next[question.id] = previous;
        } else {
          delete next[question.id];
        }
        return next;
      });
      message.error("Your answer could not be saved.");
    }
  };

  const saveEssay = async (question: IQuestion, text: string) => {
    if (!historyId) return;

    const previous = answers[question.id];

    const nextAnswer: IUserAnswer = {
      id: previous?.id ?? "",
      quizHistoryId: historyId,
      questionId: question.id,
      selectedAnswerId: null,
      essayAnswer: text,
      isCorrect: null,
    };

    setAnswers((prev) => ({
      ...prev,
      [question.id]: nextAnswer,
    }));

    try {
      await upsertUserAnswer({
        quizHistoryId: historyId,
        questionId: question.id,
        selectedAnswerId: null,
        essayAnswer: text,
      }).unwrap();
    } catch {
      message.error("Your answer could not be saved.");
    }
  };

  const handleSubmit = async () => {
    if (!historyId || isSubmitted || hasSubmittedRef.current) {
      return;
    }

    const res = await submit(historyId).unwrap();

    if (!res?.result) {
      hasSubmittedRef.current = false;
      message.error(res?.message || "Failed to submit the quiz.");
      return;
    }

    const submittedHistory = res.result;

    setIsSubmitted(true);

    if (submittedHistory.userAnswers?.length) {
      const gradedAnswers: Record<string, IUserAnswer> = {};
      submittedHistory.userAnswers.forEach((answer) => {
        gradedAnswers[answer.questionId] = answer;
      });
      setAnswers(gradedAnswers);
    }

    if (hasEssayQuestions) {
      setShowResultModal(true);
      return;
    }

    const userAnswers = submittedHistory.userAnswers ?? [];
    const correctCount = userAnswers.filter(
      (answer) => answer.isCorrect === true
    ).length;
    const totalQuestions = questions.length;
    const score =
      totalQuestions === 0
        ? 0
        : Math.round((correctCount / totalQuestions) * 100);

    setResultCorrectCount(correctCount);
    setResultScore(score);
    setShowResultModal(true);
  };

  const goToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const goPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const goNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  if (isLoadingContent || isLoadingAnswer) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (!currentItem) {
    return (
      <View style={styles.loading}>
        <Text style={styles.emptyText}>No questions found.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <QuestionHeader
        answeredCount={answeredCount}
        totalQuestions={questions.length}
        remaining={remaining}
        setRemaining={setRemaining}
        expiresAt={expiresAt}
        disabled={isSubmitted}
      />
      <QuestionNav
        ref={questionNavRef}
        questions={questions}
        answers={answers}
        currentQuestionIndex={currentQuestionIndex}
        onQuestionPress={goToQuestion}
        showResult={showResult}
      />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <QuestionContent
          content={currentItem.content}
          question={currentItem.question}
          questionNumber={currentItem.questionNumber}
        />
        <QuestionAnswerOptions
          question={currentItem.question}
          currentAnswer={currentAnswer}
          onSelectAnswer={selectAnswer}
          onSaveEssay={saveEssay}
          disabled={isSubmitted}
          showResult={showResult}
        />
        <View style={styles.bottomSpacer} />
      </ScrollView>
      <QuestionFooter
        isLoading={isLoading}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={questions.length}
        onPrevious={goPrevious}
        onNext={goNext}
        onSubmit={handleSubmit}
        disabled={isSubmitted}
      />
      <QuestionResultModal
        visible={showResultModal}
        hasEssayQuestions={hasEssayQuestions}
        correctCount={resultCorrectCount}
        totalQuestions={questions.length}
        score={resultScore ?? 0}
        onClose={() => setShowResultModal(false)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  loading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    color: colors.textMuted,
    fontSize: 15,
  },

  content: {
    flex: 1,
  },

  contentContainer: {
    padding: 18,
  },

  bottomSpacer: {
    height: 30,
  },
});

export default QuizQuestionScreen;
