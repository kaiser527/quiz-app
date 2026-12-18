import GradeDistributionCard from "@/components/client/progress/progress.grade-distribution";
import InsightCard from "@/components/client/progress/progress.insight";
import PerformanceCard from "@/components/client/progress/progress.performance";
import SkillSection from "@/components/client/progress/progress.skill";
import StreakCard from "@/components/client/progress/progress.streak";
import { colors } from "@/constants/tokens";
import { useFetchProgressQuery } from "@/redux/api/quizHistory";
import { defaultStyles } from "@/styles";
import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import type { ElementRef } from "react";
import { useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProgressScreen = () => {
  const limit = 5;

  const [showScrollTop, setShowScrollTop] = useState(false);

  const scrollViewRef = useRef<ElementRef<typeof ScrollView>>(null);

  const { data, isLoading } = useFetchProgressQuery(limit, {
    refetchOnMountOrArgChange: true,
  });
  const points = data?.result?.points ?? [];
  const overall = data?.result?.overall;
  const streak = data?.result?.streak;
  const gradeDistribution = data?.result?.gradeDistribution ?? [];

  const insight = useMemo(() => {
    if (points.length < 2) return null;
    const first = points[0].score ?? 0;
    const last = points[points.length - 1].score ?? 0;
    const difference = Math.round(last - first);
    if (difference > 0) {
      return `Your scores improved ${difference} points over your last ${points.length} quizzes.`;
    }
    if (difference < 0) {
      return `Your scores dropped ${Math.abs(
        difference
      )} points over your last ${points.length} quizzes.`;
    }
    return `Your scores stayed consistent over your last ${points.length} quizzes.`;
  }, [points]);

  if (isLoading) {
    return (
      <SafeAreaView style={[defaultStyles.container, styles.center]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <>
      <ScrollView
        ref={scrollViewRef}
        style={defaultStyles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          const offsetY = event.nativeEvent.contentOffset.y;
          setShowScrollTop(offsetY > 600);
        }}
      >
        {streak && <StreakCard streak={streak} />}
        {points.length > 0 && <PerformanceCard points={points} />}
        {gradeDistribution.length > 0 && (
          <GradeDistributionCard data={gradeDistribution} />
        )}
        {overall && <SkillSection overall={overall} />}
        {insight && <InsightCard text={insight} />}
        {!points.length && (
          <View style={styles.empty}>
            <Ionicons name="analytics-outline" size={38} color="#555" />
            <Text style={styles.emptyTitle}>No progress yet</Text>
            <Text style={styles.emptyText}>
              Complete a quiz to start tracking your progress.
            </Text>
          </View>
        )}
      </ScrollView>
      {showScrollTop && (
        <Pressable
          onPress={() => {
            scrollViewRef.current?.scrollTo({
              y: 0,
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
    </>
  );
};

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  header: {
    marginBottom: 20,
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
  },

  emptyTitle: {
    color: "#aaa",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 12,
  },

  emptyText: {
    color: "#555",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
    maxWidth: 260,
  },
});

export default ProgressScreen;
