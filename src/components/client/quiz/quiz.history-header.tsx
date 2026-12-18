import { colors } from "@/constants/tokens";
import { useFetchHistoryAvgScoreQuery } from "@/redux/api/quizHistory";
import { FontAwesome6 } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface IProps {
  totalCount: number;
  isFetching: boolean;
  refetch: () => void;
}

const HistoryHeader = ({ refetch, totalCount, isFetching }: IProps) => {
  const { data } = useFetchHistoryAvgScoreQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const averageScore = data?.result?.avgScore ?? 0;

  return (
    <View>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <FontAwesome6
              name="clipboard-check"
              size={14}
              color={colors.primary}
            />
          </View>
          <Text style={styles.statValue}>{totalCount}</Text>
          <Text style={styles.statLabel}>Attempts</Text>
        </View>
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <FontAwesome6
              name="chart-simple"
              size={14}
              color={colors.primary}
            />
          </View>
          <Text style={styles.statValue}>{averageScore}%</Text>
          <Text style={styles.statLabel}>Avg. Score</Text>
        </View>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent attempts</Text>
        <Pressable
          onPress={refetch}
          disabled={isFetching}
          hitSlop={8}
          style={({ pressed }) => [
            styles.refreshButton,
            pressed && styles.refreshButtonPressed,
            isFetching && styles.refreshButtonDisabled,
          ]}
        >
          {isFetching ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <FontAwesome6
              name="rotate-right"
              size={14}
              color={colors.primary}
            />
          )}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },

  statCard: {
    flex: 1,
    minHeight: 100,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#292929",
  },

  statIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: `${colors.primary}12`,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  statValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },

  statLabel: {
    color: "#666",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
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

  refreshButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}12`,
    borderWidth: 1,
    borderColor: `${colors.primary}25`,
  },

  refreshButtonPressed: {
    opacity: 0.65,
    transform: [{ scale: 0.94 }],
  },

  refreshButtonDisabled: {
    opacity: 0.7,
  },
});

export default HistoryHeader;
