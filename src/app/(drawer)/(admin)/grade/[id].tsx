import EssayCard from "@/components/admin/card/card.essay";
import EssayBottomCard from "@/components/admin/card/card.essay-bottom";
import { message } from "@/components/share/message-provider";
import { colors } from "@/constants/tokens";
import {
  useFetchWaitingUserAnswersQuery,
  useGradeEssayAnswersMutation,
} from "@/redux/api/quizHistory";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { skipToken } from "@reduxjs/toolkit/query";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type GradeValue = boolean;

const GradeEssayDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data, isLoading } = useFetchWaitingUserAnswersQuery(id || skipToken);

  const [gradeEssay, { isLoading: isSubmitting }] =
    useGradeEssayAnswersMutation();

  const waitingUserAnswers = data?.result ?? [];

  const [grades, setGrades] = useState<Record<string, GradeValue | undefined>>(
    {}
  );

  const gradedCount = useMemo(() => {
    return waitingUserAnswers.filter(
      (answer) => grades[answer.id] !== undefined
    ).length;
  }, [grades, waitingUserAnswers]);

  const allGraded =
    waitingUserAnswers.length > 0 && gradedCount === waitingUserAnswers.length;

  const handleGrade = (userAnswerId: string, isCorrect: boolean) => {
    setGrades((prev) => ({
      ...prev,
      [userAnswerId]: isCorrect,
    }));
  };

  const handleSubmit = async () => {
    if (!allGraded || isSubmitting) return;

    const answers = waitingUserAnswers.map((answer) => ({
      userAnswerId: answer.id,
      isCorrect: grades[answer.id] as boolean,
    }));

    const res = await gradeEssay({ answers }).unwrap();

    if (res?.statusCode === 201) {
      message.success(res.message || "Grades submitted successfully");
      router.back();
    } else {
      message.error(res.message || "Failed to submit grades");
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={waitingUserAnswers}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
              hitSlop={8}
            >
              <FontAwesome6 name="arrow-left" size={15} color="#fff" />
            </Pressable>
            <View style={styles.headerContent}>
              <Text style={styles.title}>Grade Essays</Text>
              <Text style={styles.subtitle}>
                Review each answer and assign a grade
              </Text>
            </View>
            <View style={styles.progressBadge}>
              <Text style={styles.progressValue}>
                {gradedCount}/{waitingUserAnswers.length}
              </Text>
              <Text style={styles.progressLabel}>graded</Text>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <EssayCard
            answer={item}
            index={index}
            grade={grades[item.id]}
            onGrade={handleGrade}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <FontAwesome6 name="circle-check" size={28} color="#22c55e" />
            </View>
            <Text style={styles.emptyTitle}>No essays to grade</Text>
            <Text style={styles.emptyText}>
              This submission doesn't contain any essay answers waiting for
              grading.
            </Text>
          </View>
        }
        ListFooterComponent={
          waitingUserAnswers.length > 0 ? <View /> : undefined
        }
      />
      {waitingUserAnswers.length > 0 && (
        <EssayBottomCard
          isSubmitting={isSubmitting}
          length={waitingUserAnswers.length}
          allGraded={allGraded}
          gradedCount={gradedCount}
          handleSubmit={handleSubmit}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },

  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#101010",
  },

  content: {
    padding: 16,
    paddingBottom: 130,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1c1c1c",
    borderWidth: 1,
    borderColor: "#303030",
    marginRight: 12,
  },

  headerContent: {
    flex: 1,
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },

  subtitle: {
    color: "#777",
    fontSize: 12,
    marginTop: 3,
  },

  progressBadge: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 54,
    height: 50,
    borderRadius: 14,
    backgroundColor: `${colors.primary}12`,
    borderWidth: 1,
    borderColor: `${colors.primary}25`,
  },

  progressValue: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "800",
  },

  progressLabel: {
    color: "#777",
    fontSize: 9,
    marginTop: 1,
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 100,
  },

  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(34, 197, 94, 0.2)",
    marginBottom: 18,
  },

  emptyTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 7,
  },

  emptyText: {
    color: "#777",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    textAlignVertical: "center",
  },
});

export default GradeEssayDetailScreen;
