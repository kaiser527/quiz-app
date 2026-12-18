import HistoryCard from "@/components/client/quiz/quiz.history-card";
import HistoryHeader from "@/components/client/quiz/quiz.history-header";
import QuizPagination from "@/components/client/quiz/quiz.pagination";
import { colors } from "@/constants/tokens";
import { useFetchQuizHistoriesQuery } from "@/redux/api/quizHistory";
import { defaultStyles } from "@/styles";
import { IHistory } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import { skipToken } from "@reduxjs/toolkit/query";
import { useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PAGE_SIZE = 10;

const HistoryScreen = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const qs = useMemo(() => {
    return `pageNumber=${currentPage}&pageSize=${PAGE_SIZE}`;
  }, [currentPage]);

  const { data, isLoading, isFetching, refetch } = useFetchQuizHistoriesQuery(
    qs || skipToken,
    { refetchOnMountOrArgChange: true }
  );
  const histories = data?.result?.data ?? [];
  const meta = data?.result?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const totalCount = meta?.totalCount ?? 0;

  const flatListRef = useRef<FlatList<IHistory>>(null);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <View style={defaultStyles.container}>
      <FlatList
        ref={flatListRef}
        data={histories}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        onScroll={(event) => {
          const { contentOffset, contentSize, layoutMeasurement } =
            event.nativeEvent;
          const offsetY = contentOffset.y;
          const scrollableHeight =
            contentSize.height - layoutMeasurement.height;
          setShowScrollTop(
            scrollableHeight > 0 &&
              offsetY > Math.min(300, scrollableHeight * 0.3)
          );
        }}
        scrollEventThrottle={16}
        renderItem={({ item }) => <HistoryCard history={item} />}
        ListHeaderComponent={
          <HistoryHeader
            refetch={refetch}
            totalCount={totalCount}
            isFetching={isFetching}
          />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <FontAwesome6 name="clock-rotate-left" size={26} color="#555" />
            </View>
            <Text style={styles.emptyTitle}>No quiz history yet</Text>
            <Text style={styles.emptyText}>
              Complete a quiz and your results will appear here.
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
  loading: {
    flex: 1,
    backgroundColor: "#101010",
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 80,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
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

  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#292929",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  emptyTitle: {
    color: "#ddd",
    fontSize: 16,
    fontWeight: "700",
  },

  emptyText: {
    color: "#666",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 6,
  },
});

export default HistoryScreen;
