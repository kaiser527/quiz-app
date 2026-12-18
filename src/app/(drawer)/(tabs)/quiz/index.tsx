import QuizCard from "@/components/client/quiz/quiz.card";
import QuizHeader from "@/components/client/quiz/quiz.header";
import QuizPagination from "@/components/client/quiz/quiz.pagination";
import { message } from "@/components/share/message-provider";
import { colors } from "@/constants/tokens";
import { useFetchQuizzesQuery } from "@/redux/api/quizApi";
import { useCreateQuizHistoryMutation } from "@/redux/api/quizHistory";
import { defaultStyles } from "@/styles";
import { IQuiz } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import { skipToken } from "@reduxjs/toolkit/query";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PAGE_SIZE = 5;

const QuizScreen = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedType, setSelectedType] = useState<"All" | IQuiz["type"]>(
    "All"
  );
  const [title, setTitle] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "All" | IQuiz["difficulty"]
  >("All");

  const [create] = useCreateQuizHistoryMutation();

  const flatListRef = useRef<FlatList<IQuiz>>(null);

  const qs = useMemo(() => {
    let query = `pageNumber=${currentPage}&pageSize=${PAGE_SIZE}`;
    if (selectedType !== "All") {
      query += `&type=${encodeURIComponent(selectedType)}`;
    }
    if (title.length > 0) {
      query += `&title=${encodeURIComponent(title)}`;
    }
    if (selectedDifficulty !== "All") {
      query += `&difficulty=${encodeURIComponent(selectedDifficulty)}`;
    }
    return query;
  }, [currentPage, selectedType, title, selectedDifficulty]);

  const { data, isFetching, isLoading, refetch } = useFetchQuizzesQuery(
    qs || skipToken
  );
  const quizzes = data?.result?.data ?? [];
  const meta = data?.result?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const totalCount = meta?.totalCount ?? 0;

  const router = useRouter();

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  const handlePressQuiz = async (quiz: IQuiz) => {
    if (quiz.questionCount === 0) {
      message.warning("Quiz not available yet");
      return;
    }
    const res = await create(quiz.id).unwrap();
    if (res?.result) {
      router.push({
        pathname: "/quiz/[id]",
        params: {
          id: quiz.id,
          expiresAt: res.result.expiresAt,
          historyId: res.result.id,
          isComplete: res.result.isComplete.toString(),
          score: res.result.score?.toString() || "0",
        },
      });
    } else {
      message.error(res.message);
    }
  };

  return (
    <View style={defaultStyles.container}>
      <FlatList
        ref={flatListRef}
        data={quizzes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScroll={(event) => {
          const offsetY = event.nativeEvent.contentOffset.y;
          setShowScrollTop(offsetY > 500);
        }}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <QuizCard quiz={item} onPress={() => handlePressQuiz(item)} />
        )}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={() => {
              void refetch();
            }}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <QuizHeader
            setCurrentPage={setCurrentPage}
            setSelectedType={setSelectedType}
            selectedType={selectedType}
            setTitle={setTitle}
            selectedDifficulty={selectedDifficulty}
            setSelectedDifficulty={setSelectedDifficulty}
            title={title}
            quizCount={totalCount ?? 0}
          />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <FontAwesome6 name="clipboard-question" size={32} color="#555" />
            <Text style={styles.emptyTitle}>No quizzes found</Text>
            <Text style={styles.emptyText}>
              Try selecting another category.
            </Text>
          </View>
        }
        ListFooterComponent={
          <>
            {totalCount >= 1 && (
              <QuizPagination
                currentPage={currentPage}
                totalPages={totalPages}
                isFetching={isFetching}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        }
      />
      {showScrollTop && (
        <Pressable
          onPress={() => {
            flatListRef.current?.scrollToOffset({
              offset: 0,
              animated: true,
            });
          }}
          style={({ pressed }) => [
            styles.scrollTopButton,
            pressed && styles.scrollTopButtonPressed,
          ]}
        >
          <FontAwesome6 name="arrow-up" size={15} color="#fff" />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },

  scrollTopButton: {
    position: "absolute",
    right: 18,
    bottom: 106,
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#2A2A2A",
    borderWidth: 1,
    borderColor: "#444",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 7,
  },

  scrollTopButtonPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.94 }],
  },

  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
  },

  empty: {
    alignItems: "center",
    paddingVertical: 70,
  },

  emptyTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 14,
  },

  emptyText: {
    color: "#666",
    fontSize: 13,
    marginTop: 5,
  },

  pageButtonDisabled: {
    backgroundColor: "#151515",
    borderColor: "#202020",
  },

  pageInfo: {
    minWidth: 60,
    alignItems: "center",
  },
});

export default QuizScreen;
